import Product from '../models/Product.js';
import { CATEGORY_IDS } from '../config/categories.js';
import { AppError } from '../utils/AppError.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { deleteImages } from '../utils/cloudinary.js';
import { bilingual, escapeRegex, imageList, oneOf, pageParams, str } from '../utils/validate.js';

function readProduct(body = {}) {
  return {
    categoryId: oneOf(body.categoryId, CATEGORY_IDS, 'categoryId'),
    title: {
      ...bilingual(body.title, { field: 'title', max: 120, required: 'both' }),
      ur: str(body.title?.ur, { field: 'title.ur', max: 120 }),
    },
    description: {
      ...bilingual(body.description, { field: 'description', max: 1500, multiline: true }),
      ur: str(body.description?.ur, { field: 'description.ur', max: 1500, multiline: true }),
    },
    fabric: bilingual(body.fabric, { field: 'fabric', max: 200 }),
    priceText: bilingual(body.priceText, { field: 'priceText', max: 120 }),
    leadTime: bilingual(body.leadTime, { field: 'leadTime', max: 80 }),
    images: imageList(body.images, { field: 'images', min: 1, max: 8 }),
    imageCaptions: Array.isArray(body.imageCaptions)
      ? body.imageCaptions.slice(0, 8).map((caption) => ({
          ar: str(caption?.ar, { field: 'imageCaptions.ar', max: 140 }),
          en: str(caption?.en, { field: 'imageCaptions.en', max: 140 }),
        }))
      : [],
    isFeatured: body.isFeatured === true,
    isActive: body.isActive !== false,
  };
}

// GET /api/products (public: only visible products)
export const getProducts = asyncHandler(async (req, res) => {
  const filter = { isActive: true };
  const categoryId = oneOf(req.query.categoryId, CATEGORY_IDS, 'categoryId', { required: false });
  if (categoryId) filter.categoryId = categoryId;
  if (req.query.featured === 'true') filter.isFeatured = true;
  const limit = Math.min(100, Math.max(1, parseInt(req.query.limit, 10) || 100));

  const products = await Product.find(filter).sort({ isFeatured: -1, createdAt: -1 }).limit(limit);
  res.json(products);
});

// GET /api/products/admin/list (admin: everything, searchable, paginated)
export const adminListProducts = asyncHandler(async (req, res) => {
  const filter = {};
  const categoryId = oneOf(req.query.categoryId, CATEGORY_IDS, 'categoryId', { required: false });
  if (categoryId) filter.categoryId = categoryId;
  if (req.query.status === 'active') filter.isActive = true;
  if (req.query.status === 'hidden') filter.isActive = false;

  const q = str(req.query.q, { field: 'q', max: 80 });
  if (q) {
    const rx = new RegExp(escapeRegex(q), 'i');
    filter.$or = [{ 'title.ar': rx }, { 'title.en': rx }, { 'title.ur': rx }];
  }

  const { page, limit, skip } = pageParams(req.query, { defaultLimit: 20 });
  const [items, total] = await Promise.all([
    Product.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limit),
    Product.countDocuments(filter),
  ]);
  res.json({ items, total, page, pages: Math.max(1, Math.ceil(total / limit)) });
});

// GET /api/products/:id (public: visible products only)
export const getProductById = asyncHandler(async (req, res) => {
  const product = await Product.findOne({ _id: req.params.id, isActive: true });
  if (!product) throw new AppError(404, 'NOT_FOUND', 'Product not found');
  res.json(product);
});

// GET /api/products/admin/:id (admin: also hidden products)
export const adminGetProduct = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id);
  if (!product) throw new AppError(404, 'NOT_FOUND', 'Product not found');
  res.json(product);
});

// POST /api/products
export const createProduct = asyncHandler(async (req, res) => {
  const product = await Product.create(readProduct(req.body));
  res.status(201).json(product);
});

// POST /api/products/bulk  { items: [ ...products ] }
export const createManyProducts = asyncHandler(async (req, res) => {
  const items = req.body?.items;
  if (!Array.isArray(items) || items.length === 0 || items.length > 30) {
    throw new AppError(400, 'VALIDATION_ERROR', 'Send between 1 and 30 products', { field: 'items' });
  }
  const docs = items.map(readProduct);
  const created = await Product.insertMany(docs);
  res.status(201).json({ created: created.length });
});

// PUT /api/products/:id
export const updateProduct = asyncHandler(async (req, res) => {
  const existing = await Product.findById(req.params.id);
  if (!existing) throw new AppError(404, 'NOT_FOUND', 'Product not found');

  const data = readProduct(req.body);
  const removed = existing.images.filter((url) => !data.images.includes(url));

  existing.set(data);
  await existing.save();
  deleteImages(removed);
  res.json(existing);
});

// PATCH /api/products/:id/flags  { isFeatured?, isActive? }
export const updateProductFlags = asyncHandler(async (req, res) => {
  const update = {};
  if (typeof req.body?.isFeatured === 'boolean') update.isFeatured = req.body.isFeatured;
  if (typeof req.body?.isActive === 'boolean') update.isActive = req.body.isActive;
  if (Object.keys(update).length === 0) {
    throw new AppError(400, 'VALIDATION_ERROR', 'Nothing to update');
  }
  const product = await Product.findByIdAndUpdate(req.params.id, update, { new: true });
  if (!product) throw new AppError(404, 'NOT_FOUND', 'Product not found');
  res.json(product);
});

// DELETE /api/products/:id
export const deleteProduct = asyncHandler(async (req, res) => {
  const product = await Product.findByIdAndDelete(req.params.id);
  if (!product) throw new AppError(404, 'NOT_FOUND', 'Product not found');
  deleteImages(product.images);
  res.json({ ok: true });
});

// PATCH /api/products/:id/view (public)
export const incrementViews = asyncHandler(async (req, res) => {
  await Product.updateOne({ _id: req.params.id, isActive: true }, { $inc: { views: 1 } });
  res.json({ ok: true });
});
