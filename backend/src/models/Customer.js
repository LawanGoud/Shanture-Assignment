import mongoose from 'mongoose';
const CustomerSchema = new mongoose.Schema({
  name: String,
  region: String,
  type: String,
  channel: String
},{ timestamps:true });
export default mongoose.model('Customer', CustomerSchema);
