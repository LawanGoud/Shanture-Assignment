import { Router } from 'express';
import { asyncHandler } from '../utils/errors.js';
import mongoose from 'mongoose';

const router = Router();
const ReportSchema = new mongoose.Schema({
  shareId: { type: String, unique: true },
  filters: {},
  snapshots: {},
  createdAt: { type: Date, default: Date.now }
});
const Report = mongoose.model('Report', ReportSchema);

router.post('/', asyncHandler(async (req,res)=>{
  const shareId = Math.random().toString(36).slice(2,8);
  const doc = await Report.create({ shareId, ...req.body });
  res.json({ shareId: doc.shareId });
}));

router.get('/:shareId', asyncHandler(async (req,res)=>{
  const doc = await Report.findOne({ shareId: req.params.shareId });
  if(!doc) return res.status(404).json({error:'not found'});
  res.json(doc);
}));

export default router;
