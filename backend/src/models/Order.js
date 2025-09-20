import mongoose from 'mongoose';
const OrderItemSchema = new mongoose.Schema({
  productId: { type: mongoose.Schema.Types.ObjectId, ref: 'Product' },
  qty: Number,
  unitPrice: Number,
  discountPct: Number
},{ _id:false });
const OrderSchema = new mongoose.Schema({
  orderDate: Date,
  customerId: { type: mongoose.Schema.Types.ObjectId, ref: 'Customer' },
  items: [OrderItemSchema],
  region: String,
  channel: String
},{ timestamps:true });
export default mongoose.model('Order', OrderSchema);
