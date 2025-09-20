import mongoose from 'mongoose';
const MetricsDailySchema = new mongoose.Schema({
  date: { type: Date, index: true },
  revenue: Number,
  orders: Number,
  units: Number,
  aov: Number,
  dims: { region: String, category: String, channel: String }
});
export default mongoose.model('MetricsDaily', MetricsDailySchema);
