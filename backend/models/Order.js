import mongoose from 'mongoose';

const orderSchema = new mongoose.Schema({
  userName: { type: String, required: true },
  email: { type: String, required: true },
  products: [
    {
      productId: { type: String, required: true },
      name: String,
      price: Number,
      qty: Number,
      image: String,
    }
  ],
  totalAmount: { type: Number, required: true },
  address: { type: String, required: true },
  status: { type: String, default: 'pending' },
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.model('Order', orderSchema); 