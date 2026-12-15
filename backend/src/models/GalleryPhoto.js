import mongoose from 'mongoose';
import { CATEGORY_IDS } from '../config/categories.js';

const gallerySchema = new mongoose.Schema(
  {
    categoryId: { type: String, required: true, enum: CATEGORY_IDS, index: true },
    image: { type: String, required: true },
    caption: {
      ar: { type: String, trim: true, required: true },
      en: { type: String, trim: true, required: true },
    },
  },
  { timestamps: true }
);

export default mongoose.model('GalleryPhoto', gallerySchema);
