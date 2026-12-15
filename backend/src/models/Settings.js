import mongoose from 'mongoose';
import { CATEGORY_IDS } from '../config/categories.js';

const text = { type: String, trim: true, default: '' };
const localized = { ar: text, en: text };

// A single document holding the shop details shown on the website.
const settingsSchema = new mongoose.Schema(
  {
    key: { type: String, default: 'main', unique: true },
    phone: { type: String, trim: true, default: '+966540010927' },
    whatsapp: { type: String, trim: true, default: '966540010927' },
    address: {
      ar: { ...text, default: '2833 طريق الملك عبد الله، حي المرسلات، الرياض 12444' },
      en: { ...text, default: '2833 King Abdullah Rd, Al-Mursalat, Riyadh 12444' },
    },
    mapsUrl: {
      ...text,
      default: 'https://www.google.com/maps/search/?api=1&query=2833+King+Abdullah+Rd+Riyadh+12444+Saudi+Arabia',
    },
    hours: {
      ar: { ...text, default: 'السبت – الخميس: 9:00 صباحاً – 11:00 مساءً' },
      en: { ...text, default: 'Sat – Thu: 9:00 AM – 11:00 PM' },
    },
    social: {
      instagram: text,
      facebook: text,
      x: text,
    },
    // Counters shown on the home page. Empty = the section stays hidden.
    stats: [{ value: { type: Number, min: 0 }, label: localized }],
    // "Starting from" text under each category (for example 165 SAR / meter)
    categoryPrices: [
      { categoryId: { type: String, enum: CATEGORY_IDS }, text: localized },
    ],
  },
  { timestamps: true }
);

export default mongoose.model('Settings', settingsSchema);
