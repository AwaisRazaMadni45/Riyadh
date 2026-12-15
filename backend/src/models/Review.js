import mongoose from 'mongoose';

const text = { type: String, trim: true, default: '' };

const reviewSchema = new mongoose.Schema(
  {
    name: { ar: text, en: text },
    text: { ar: text, en: text },
    location: { ar: text, en: text },
    rating: { type: Number, required: true, min: 1, max: 5 },
    isVisible: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export default mongoose.model('Review', reviewSchema);
