import ContactMessage from '../models/ContactMessage.js';
import { CATEGORY_IDS, REQUEST_STATUSES, REQUEST_TYPES } from '../config/categories.js';
import { AppError } from '../utils/AppError.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { oneOf, pageParams, phone, str } from '../utils/validate.js';

// POST /api/contact (public: contact form, quote form, home-visit booking)
export const submitRequest = asyncHandler(async (req, res) => {
  const body = req.body || {};

  // Hidden "website" field: real visitors never fill it, spam bots do.
  if (typeof body.website === 'string' && body.website.trim() !== '') {
    return res.status(201).json({ ok: true });
  }

  const type = oneOf(body.type || 'contact', REQUEST_TYPES, 'type');
  const message = str(body.message, { field: 'message', max: 2000, multiline: true, required: type !== 'visit' });

  const request = await ContactMessage.create({
    type,
    name: str(body.name, { field: 'name', max: 80, min: 2, required: true }),
    phone: phone(body.phone),
    message,
    service: oneOf(body.service, [...CATEGORY_IDS, 'other'], 'service', { required: false }) || '',
    area: str(body.area, { field: 'area', max: 80 }),
    preferredDate: str(body.preferredDate, { field: 'preferredDate', max: 40 }),
    language: body.language === 'en' ? 'en' : 'ar',
  });

  res.status(201).json({ ok: true, id: request._id });
});

// GET /api/contact (admin)
export const listRequests = asyncHandler(async (req, res) => {
  const filter = {};
  const type = oneOf(req.query.type, REQUEST_TYPES, 'type', { required: false });
  const status = oneOf(req.query.status, REQUEST_STATUSES, 'status', { required: false });
  if (type) filter.type = type;
  if (status) filter.status = status;

  const { page, limit, skip } = pageParams(req.query, { defaultLimit: 20 });
  const [items, total, newCount] = await Promise.all([
    ContactMessage.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limit),
    ContactMessage.countDocuments(filter),
    ContactMessage.countDocuments({ status: 'new' }),
  ]);
  res.json({ items, total, newCount, page, pages: Math.max(1, Math.ceil(total / limit)) });
});

// PATCH /api/contact/:id  { status }
export const updateRequestStatus = asyncHandler(async (req, res) => {
  const status = oneOf(req.body?.status, REQUEST_STATUSES, 'status');
  const request = await ContactMessage.findByIdAndUpdate(req.params.id, { status }, { new: true });
  if (!request) throw new AppError(404, 'NOT_FOUND', 'Request not found');
  res.json(request);
});

// DELETE /api/contact/:id
export const deleteRequest = asyncHandler(async (req, res) => {
  const request = await ContactMessage.findByIdAndDelete(req.params.id);
  if (!request) throw new AppError(404, 'NOT_FOUND', 'Request not found');
  res.json({ ok: true });
});
