import { Router } from 'express';
import { asyncHandler } from '../utils/errors.js';
import { scanAnomalies, contributionBreakdown } from '../services/leak.service.js';

const router = Router();

router.get('/scan', asyncHandler(async (req,res)=>{
  const { start, end, metric='revenue' } = req.query;
  if(!start||!end) return res.status(400).json({error:'start & end required'});
  const data = await scanAnomalies({ start, end, metric });
  res.json(data);
}));

router.get('/contributions', asyncHandler(async (req,res)=>{
  const { date } = req.query;
  if(!date) return res.status(400).json({error:'date required YYYY-MM-DD'});
  const data = await contributionBreakdown({ date });
  res.json(data);
}));

export default router;
