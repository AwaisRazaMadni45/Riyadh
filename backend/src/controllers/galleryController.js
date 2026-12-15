import GalleryPhoto from '../models/GalleryPhoto.js';
import { CATEGORY_IDS } from '../config/categories.js';
import { AppError } from '../utils/AppError.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { deleteImages } from '../utils/cloudinary.js';
import { imageUrl, oneOf, str } from '../utils/validate.js';

function readPhoto(body = {}) {
  return {
    categoryId: oneOf(body.categoryId, CATEGORY_IDS, 'categoryId'),
    image: imageUrl(body.image, 'image'),
    caption: {
      ar: str(body.caption?.ar, { field: 'caption.ar', max: 140, required: true }),
      en: str(body.caption?.en, { field: 'caption.en', max: 140, required: true }),
    },
  };
}

export const getGalleryPhotos = asyncHandler(async (req, res) => {
  const filter = {};
  const categoryId = oneOf(req.query.categoryId, CATEGORY_IDS, 'categoryId', { required: false });
  if (categoryId) filter.categoryId = categoryId;
  res.json(await GalleryPhoto.find(filter).sort({ createdAt: -1 }).limit(200));
});

export const createGalleryPhoto = asyncHandler(async (req, res) => {
  res.status(201).json(await GalleryPhoto.create(readPhoto(req.body)));
});

// POST /api/gallery/bulk  { items: [ ...photos ] }  (up to 30 at once)
export const createManyGalleryPhotos = asyncHandler(async (req, res) => {
  const items = req.body?.items;
  if (!Array.isArray(items) || items.length === 0 || items.length > 30) {
    throw new AppError(400, 'VALIDATION_ERROR', 'Send between 1 and 30 photos', { field: 'items' });
  }
  const created = await GalleryPhoto.insertMany(items.map(readPhoto));
  res.status(201).json({ created: created.length });
});

export const updateGalleryPhoto = asyncHandler(async (req, res) => {
  const photo = await GalleryPhoto.findById(req.params.id);
  if (!photo) throw new AppError(404, 'NOT_FOUND', 'Photo not found');
  const data = readPhoto(req.body);
  const oldImage = photo.image;
  photo.set(data);
  await photo.save();
  if (oldImage !== data.image) deleteImages([oldImage]);
  res.json(photo);
});

export const deleteGalleryPhoto = asyncHandler(async (req, res) => {
  const photo = await GalleryPhoto.findByIdAndDelete(req.params.id);
  if (!photo) throw new AppError(404, 'NOT_FOUND', 'Photo not found');
  deleteImages([photo.image]);
  res.json({ ok: true });
});
