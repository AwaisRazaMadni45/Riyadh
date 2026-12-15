import Order from '../models/Order.js';
import { AppError } from '../utils/AppError.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { integer, number, str } from '../utils/validate.js';

export const createOrder = asyncHandler(async (req, res) => {
  const body = req.body || {};
  const order = await Order.create({
    productName: str(body.productName, { field: 'productName', max: 160, required: true }),
    quantity: integer(body.quantity ?? 1, { field: 'quantity', min: 1, max: 10000 }),
    price: number(body.price, { field: 'price', min: 0 }),
    customerName: str(body.customerName, { field: 'customerName', max: 80, required: true }),
    customerPhone: str(body.customerPhone, { field: 'customerPhone', max: 30 }),
  });
  res.status(201).json(order);
});

export const getOrders = asyncHandler(async (req, res) => {
  const orders = await Order.find().sort({ createdAt: -1 }).limit(500);
  const totalRevenue = orders.reduce((sum, o) => sum + o.price * o.quantity, 0);
  res.json({ orders, totalRevenue, totalOrders: orders.length });
});

export const deleteOrder = asyncHandler(async (req, res) => {
  const order = await Order.findByIdAndDelete(req.params.id);
  if (!order) throw new AppError(404, 'NOT_FOUND', 'Sale not found');
  res.json({ ok: true });
});
