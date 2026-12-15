import { AppError } from '../utils/AppError.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { deleteImages, isCloudinaryConfigured } from '../utils/cloudinary.js';
import { imageUrl } from '../utils/validate.js';

// Runs before multer so a missing Cloudinary setup gives a clear message.
export const requireStorage = (req, res, next) => {
  if (!isCloudinaryConfigured()) {
    return next(new AppError(503, 'UPLOAD_NOT_CONFIGURED', 'Image storage is not set up yet'));
  }
  next();
};

// POST /api/upload  (form-data, field "images", up to 8 files)
export const uploadImages = (req, res, next) => {
  const files = req.files || [];
  if (files.length === 0) return next(new AppError(400, 'NO_FILE', 'No image was uploaded'));
  res.status(201).json({ urls: files.map((file) => file.path) });
};

// DELETE /api/upload  { url }
export const removeImage = asyncHandler(async (req, res) => {
  const url = imageUrl(req.body?.url, 'url');
  await deleteImages([url]);
  res.json({ ok: true });
});
