import Review from '../models/Review.js';
import { AppError } from '../utils/AppError.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { bilingual, integer } from '../utils/validate.js';

function readReview(body = {}) {
  return {
    name: bilingual(body.name, { field: 'name', max: 80, required: 'any' }),
    text: bilingual(body.text, { field: 'text', max: 600, required: 'any', multiline: true }),
    location: bilingual(body.location, { field: 'location', max: 80 }),
    rating: integer(body.rating, { field: 'rating', min: 1, max: 5 }),
    isVisible: body.isVisible !== false,
  };
}

// Public: only reviews the owner chose to show
export const getReviews = asyncHandler(async (req, res) => {
  res.json(await Review.find({ isVisible: true }).sort({ createdAt: -1 }).limit(50));
});

export const adminListReviews = asyncHandler(async (req, res) => {
  res.json(await Review.find().sort({ createdAt: -1 }));
});

export const createReview = asyncHandler(async (req, res) => {
  res.status(201).json(await Review.create(readReview(req.body)));
});

export const updateReview = asyncHandler(async (req, res) => {
  const review = await Review.findByIdAndUpdate(req.params.id, readReview(req.body), {
    new: true,
    runValidators: true,
  });
  if (!review) throw new AppError(404, 'NOT_FOUND', 'Review not found');
  res.json(review);
});

export const deleteReview = asyncHandler(async (req, res) => {
  const review = await Review.findByIdAndDelete(req.params.id);
  if (!review) throw new AppError(404, 'NOT_FOUND', 'Review not found');
  res.json({ ok: true });
});
