import mongoose from 'mongoose';
import { CATEGORY_IDS } from '../config/categories.js';

const text = { type: String, trim: true, default: '' };
const localized = { ar: text, en: text };

const productSchema = new mongoose.Schema(
  {
    categoryId: { type: String, required: true, enum: CATEGORY_IDS, index: true },
    title: { ar: { ...text, required: true }, en: { ...text, required: true }, ur: text },
    description: { ...localized, ur: text },
    fabric: localized,
    priceText: localized,
    leadTime: localized,
    images: {
      type: [String],
      validate: [(list) => list.length >= 1 && list.length <= 8, 'A product needs 1 to 8 images'],
    },
    imageCaptions: {
      type: [{ ar: { ...text }, en: { ...text } }],
      default: [],
      validate: [(list) => list.length <= 8, 'A product can have captions for up to 8 images'],
    },
    isFeatured: { type: Boolean, default: false },
    isActive: { type: Boolean, default: true },
    views: { type: Number, default: 0 },
  },
  { timestamps: true }
);

productSchema.index({ isActive: 1, categoryId: 1, createdAt: -1 });

export default mongoose.model('Product', productSchema);
