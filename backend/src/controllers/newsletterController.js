import Newsletter from '../models/Newsletter.js';
import { AppError } from '../utils/AppError.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { str } from '../utils/validate.js';

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export const subscribe = asyncHandler(async (req, res) => {
  const email = str(req.body?.email, { field: 'email', max: 120, required: true }).toLowerCase();
  if (!EMAIL.test(email)) throw new AppError(400, 'VALIDATION_ERROR', 'Invalid email', { field: 'email' });
  await Newsletter.updateOne({ email }, { $setOnInsert: { email } }, { upsert: true });
  res.status(201).json({ ok: true });
});

export const getSubscribers = asyncHandler(async (req, res) => {
  res.json(await Newsletter.find().sort({ createdAt: -1 }).limit(1000));
});
