import { Router } from 'express';
import { asyncHandler } from '../utils/errors.js';
import { runSimulation } from '../services/sim.service.js';

const router = Router();
router.post('/run', asyncHandler(async (req,res)=>{
  const { filters, knobs } = req.body || {};
  const data = await runSimulation({ filters, knobs });
  res.json(data);
}));
export default router;
