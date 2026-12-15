import mongoose from 'mongoose';

// Sales log: the shop owner records a confirmed sale by hand.
const orderSchema = new mongoose.Schema(
  {
    productName: { type: String, required: true, trim: true },
    quantity: { type: Number, required: true, default: 1, min: 1 },
    price: { type: Number, required: true, min: 0 },
    customerName: { type: String, required: true, trim: true },
    customerPhone: { type: String, trim: true, default: '' },
  },
  { timestamps: true }
);

export default mongoose.model('Order', orderSchema);
