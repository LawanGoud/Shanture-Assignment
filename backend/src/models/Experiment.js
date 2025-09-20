import mongoose from 'mongoose';
const ExperimentSchema = new mongoose.Schema({
  name: String,
  createdAt: { type: Date, default: Date.now },
  knobs: {},
  result: {}
});
export default mongoose.model('Experiment', ExperimentSchema);
