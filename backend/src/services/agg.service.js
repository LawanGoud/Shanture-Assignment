import Order from '../models/Order.js';

export async function getSummary({ start, end, filters }){
  const match = { orderDate: { $gte: new Date(start), $lte: new Date(end) } };
  if(filters?.region) match.region = filters.region;
  if(filters?.channel) match.channel = filters.channel;

  const pipeline = [
    { $match: match },
    { $unwind: '$items' },
    { $lookup: { from: 'products', localField: 'items.productId', foreignField: '_id', as: 'p' } },
    { $unwind: '$p' },
    { $addFields: {
        lineRevenue: { $multiply: [ '$items.qty', { $multiply: [ '$items.unitPrice', { $subtract: [1, { $divide: ['$items.discountPct', 100] }] } ] } ] },
        lineUnits: '$items.qty'
    } },
    { $group: {
        _id: '$_id',
        revenue: { $sum: '$lineRevenue' },
        units: { $sum: '$lineUnits' }
    } },
    { $group: {
        _id: null,
        revenue: { $sum: '$revenue' },
        units: { $sum: '$units' },
        orders: { $sum: 1 }
    } },
    { $addFields: { aov: { $cond: [{ $eq: ['$orders', 0] }, 0, { $divide: ['$revenue', '$orders'] }] } } },
    { $project: { _id:0 } }
  ];
  const [res] = await Order.aggregate(pipeline);
  return res || { revenue:0, units:0, orders:0, aov:0 };
}

export async function getTimeseries({ start, end, metric='revenue' }){
  const match = { orderDate: { $gte: new Date(start), $lte: new Date(end) } };
  const pipeline = [
    { $match: match },
    { $unwind: '$items' },
    { $addFields: {
        lineRevenue: { $multiply: [ '$items.qty', { $multiply: [ '$items.unitPrice', { $subtract: [1, { $divide: ['$items.discountPct',100] }] } ] } ] },
        lineUnits: '$items.qty'
    } },
    { $group: {
        _id: { $dateToString: { format: '%Y-%m-%d', date: '$orderDate' } },
        revenue: { $sum: '$lineRevenue' },
        units: { $sum: '$lineUnits' },
        ordersArray: { $addToSet: '$_id' }       // collect unique order ids
    } },
    { $addFields: { orders: { $size: '$ordersArray' } } }, // turn array → count
    { $addFields: { aov: { $cond: [ { $eq: ['$orders',0] }, 0, { $divide: ['$revenue', '$orders'] } ] } } },
    { $project: { date: '$_id', _id:0, value: `$${metric}` } },
    { $sort: { date: 1 } }
  ];
  return Order.aggregate(pipeline);
}


export async function topProducts({ start, end, limit=5 }){
  const pipeline = [
    { $match: { orderDate: { $gte: new Date(start), $lte: new Date(end) } } },
    { $unwind: '$items' },
    { $lookup: { from: 'products', localField: 'items.productId', foreignField: '_id', as: 'p' } },
    { $unwind: '$p' },
    { $addFields: { lineRevenue: { $multiply: [ '$items.qty', { $multiply: [ '$items.unitPrice', { $subtract: [1, { $divide: ['$items.discountPct',100] }] } ] } ] } } },
    { $group: { _id: '$p.name', qty: { $sum: '$items.qty' }, revenue: { $sum: '$lineRevenue' } } },
    { $sort: { revenue: -1 } },
    { $limit: limit }
  ];
  return Order.aggregate(pipeline);
}
