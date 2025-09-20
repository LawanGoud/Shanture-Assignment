import mongoose from 'mongoose';
const AnomalySchema = new mongoose.Schema({
  metric: String,
  date: Date,
  score: Number,
  direction: String,
  suspects: [{ dimension: String, value: String, contributionPct: Number }]
},{ timestamps:true });
export default mongoose.model('Anomaly', AnomalySchema);
