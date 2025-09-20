import { Router } from 'express';
import { validate, dateRangeSchema } from '../utils/validate.js';
import { asyncHandler } from '../utils/errors.js';
import { getSummary, getTimeseries, topProducts } from '../services/agg.service.js';

const router = Router();

router.get('/summary', validate(dateRangeSchema), asyncHandler(async (req,res)=>{
  const { start, end, region, channel } = req.query;
  const data = await getSummary({ start, end, filters:{ region, channel } });
  res.json(data);
}));

router.get('/timeseries', asyncHandler(async (req,res)=>{
  const { start, end, metric='revenue' } = req.query;
  if(!start||!end) return res.status(400).json({error:'start & end required'});
  const data = await getTimeseries({ start, end, metric });
  res.json(data);
}));

router.get('/top-products', validate(dateRangeSchema), asyncHandler(async (req,res)=>{
  const { start, end, limit } = req.query;
  const data = await topProducts({ start, end, limit: Number(limit)||5 });
  res.json(data);
}));

export default router;
