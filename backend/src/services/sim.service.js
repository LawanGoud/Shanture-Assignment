import Order from '../models/Order.js';

export async function runSimulation({ filters={}, knobs }){
  const end = new Date();
  const start = new Date(end); start.setDate(end.getDate()-28);

  const match = { orderDate: { $gte: start, $lte: end } };
  if(filters.region) match.region = filters.region;

  const [base] = await Order.aggregate([
    { $match: match },
    { $unwind: '$items' },
    { $lookup: { from: 'products', localField: 'items.productId', foreignField: '_id', as: 'p' } },
    { $unwind: '$p' },
    { $addFields: {
      revenue: { $multiply: [ '$items.qty', { $multiply: [ '$items.unitPrice', { $subtract: [1, { $divide: ['$items.discountPct',100] }] } ] } ] },
      cost: { $multiply: [ '$items.qty', '$p.cost' ] },
      elasticity: '$p.elasticity'
    } },
    { $group: { _id: null, revenue: { $sum: '$revenue' }, cost: { $sum: '$cost' }, avgElasticity: { $avg: '$elasticity' } } },
    { $project: { _id:0, revenue:1, margin: { $subtract: ['$revenue', '$cost'] }, avgElasticity:1 } }
  ]);

  const priceDelta = (knobs.priceDeltaPct||0)/100;
  const discountDelta = (knobs.discountDeltaPct||0)/100;
  const lift = filters.region && knobs.campaignLiftPctByRegion?.[filters.region] ? knobs.campaignLiftPctByRegion[filters.region]/100 : 0;
  const elasticity = base?.avgElasticity ?? 0.8;
  const demandFactor = (1 + lift) * (1 - elasticity * priceDelta);

  const scenarioRevenue = (base?.revenue||0) * demandFactor * (1 - discountDelta);
  const scenarioMargin = (base?.margin||0) * demandFactor;

  return {
    base: { revenue: base?.revenue||0, margin: base?.margin||0 },
    scenario: { revenue: scenarioRevenue, margin: scenarioMargin },
    delta: { revenue: scenarioRevenue - (base?.revenue||0), margin: scenarioMargin - (base?.margin||0) },
    notes: `Elasticity ${ (elasticity).toFixed(2) }, lift ${(lift*100).toFixed(1)}%`
  };
}
