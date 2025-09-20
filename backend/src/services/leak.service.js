import { getTimeseries } from './agg.service.js';
import Order from '../models/Order.js';

function zScores(values){
  const n = values.length || 1;
  const mean = values.reduce((a,b)=>a+b,0)/n;
  const sd = Math.sqrt(values.reduce((a,b)=>a+(b-mean)**2,0)/n) || 0;
  return values.map(v => ({ v, z: sd ? (v - mean) / sd : 0, mean, sd }));
}

export async function scanAnomalies({ start, end, metric='revenue', z=2 }){
  const ts = await getTimeseries({ start, end, metric });
  const zs = zScores(ts.map(d=>d.value));
  const anomalies = zs
    .map((zv, i)=> ({ date: ts[i].date, value: zv.v, z: zv.z }))
    .filter(x => Math.abs(x.z) >= z)
    .map(x => ({ metric, date: x.date, score: Math.abs(x.z), direction: x.z>=0?'up':'down' }));
  return { anomalies };
}

export async function contributionBreakdown({ date }){
  const dayStart = new Date(date); dayStart.setHours(0,0,0,0);
  const dayEnd = new Date(date); dayEnd.setHours(23,59,59,999);

  const pipeline = [
    { $match: { orderDate: { $gte: dayStart, $lte: dayEnd } } },
    { $unwind: '$items' },
    { $addFields: { lineRevenue: { $multiply: [ '$items.qty', { $multiply: [ '$items.unitPrice', { $subtract: [1, { $divide: ['$items.discountPct',100] }] } ] } ] } } },
    { $group: { _id: { region: '$region' }, revenue: { $sum: '$lineRevenue' } } },
    { $sort: { revenue: -1 } }
  ];
  const byRegion = await Order.aggregate(pipeline);
  const total = byRegion.reduce((a,b)=>a+b.revenue,0);
  const suspects = byRegion.map(r => ({
    dimension: 'region', value: r._id.region, contributionPct: total? (r.revenue/total)*100 : 0
  }));
  return { suspects };
}
