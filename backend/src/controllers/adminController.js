import jwt from 'jsonwebtoken';
import Admin from '../models/Admin.js';
import Product from '../models/Product.js';
import Review from '../models/Review.js';
import GalleryPhoto from '../models/GalleryPhoto.js';
import ContactMessage from '../models/ContactMessage.js';
import Order from '../models/Order.js';
import { AppError } from '../utils/AppError.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { str } from '../utils/validate.js';

const signToken = (admin) =>
  jwt.sign({ id: admin._id, username: admin.username }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || '7d',
  });

// POST /api/admin/login
export const loginAdmin = asyncHandler(async (req, res) => {
  const username = str(req.body?.username, { field: 'username', max: 60, required: true }).toLowerCase();
  const password = str(req.body?.password, { field: 'password', max: 200, required: true });

  const admin = await Admin.findOne({ username });
  if (!admin || !(await admin.comparePassword(password))) {
    throw new AppError(401, 'INVALID_CREDENTIALS', 'Invalid username or password');
  }
  res.json({ token: signToken(admin), admin: { id: admin._id, username: admin.username } });
});

// GET /api/admin/me
export const getMe = asyncHandler(async (req, res) => {
  const admin = await Admin.findById(req.admin.id).select('username');
  if (!admin) throw new AppError(401, 'UNAUTHORIZED', 'Please log in');
  res.json({ id: admin._id, username: admin.username });
});

// PUT /api/admin/password
export const changePassword = asyncHandler(async (req, res) => {
  const current = str(req.body?.currentPassword, { field: 'currentPassword', max: 200, required: true });
  const next = str(req.body?.newPassword, { field: 'newPassword', max: 200, required: true, min: 8 });

  const admin = await Admin.findById(req.admin.id);
  if (!admin || !(await admin.comparePassword(current))) {
    throw new AppError(400, 'WRONG_PASSWORD', 'Current password is incorrect');
  }
  if (current === next) {
    throw new AppError(400, 'SAME_PASSWORD', 'New password must be different');
  }
  admin.password = next;
  await admin.save();
  res.json({ ok: true });
});

// GET /api/admin/stats - numbers for the dashboard
export const getStats = asyncHandler(async (req, res) => {
  const startOfToday = new Date();
  startOfToday.setHours(0, 0, 0, 0);

  const [products, activeProducts, gallery, reviews, newRequests, requestsToday, latestRequests, sales] =
    await Promise.all([
      Product.countDocuments(),
      Product.countDocuments({ isActive: true }),
      GalleryPhoto.countDocuments(),
      Review.countDocuments(),
      ContactMessage.countDocuments({ status: 'new' }),
      ContactMessage.countDocuments({ createdAt: { $gte: startOfToday } }),
      ContactMessage.find().sort({ createdAt: -1 }).limit(5),
      Order.aggregate([
        { $group: { _id: null, revenue: { $sum: { $multiply: ['$price', '$quantity'] } }, count: { $sum: 1 } } },
      ]),
    ]);

  res.json({
    products,
    activeProducts,
    gallery,
    reviews,
    newRequests,
    requestsToday,
    latestRequests,
    sales: { revenue: sales[0]?.revenue || 0, count: sales[0]?.count || 0 },
  });
});
