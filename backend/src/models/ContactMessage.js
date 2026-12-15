import mongoose from 'mongoose';
import { CATEGORY_IDS, REQUEST_STATUSES, REQUEST_TYPES } from '../config/categories.js';

// One collection for every request that comes from the website:
// contact messages, price quotes and free home-visit bookings.
const requestSchema = new mongoose.Schema(
  {
    type: { type: String, enum: REQUEST_TYPES, default: 'contact', index: true },
    status: { type: String, enum: REQUEST_STATUSES, default: 'new', index: true },
    name: { type: String, required: true, trim: true },
    phone: { type: String, required: true, trim: true },
    message: { type: String, trim: true, default: '' },
    service: { type: String, enum: [...CATEGORY_IDS, 'other', ''], default: '' },
    area: { type: String, trim: true, default: '' },
    preferredDate: { type: String, trim: true, default: '' },
    language: { type: String, enum: ['ar', 'en'], default: 'ar' },
  },
  { timestamps: true }
);

requestSchema.index({ createdAt: -1 });

export default mongoose.model('ContactMessage', requestSchema);
