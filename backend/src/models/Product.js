import mongoose from 'mongoose';
const ProductSchema = new mongoose.Schema({
  name: String,
  category: String,
  price: Number,
  cost: Number,
  elasticity: Number
},{ timestamps:true });
export default mongoose.model('Product', ProductSchema);
