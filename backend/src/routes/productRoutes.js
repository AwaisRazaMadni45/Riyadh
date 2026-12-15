import express from 'express';
import {
  adminGetProduct,
  adminListProducts,
  createManyProducts,
  createProduct,
  deleteProduct,
  getProductById,
  getProducts,
  incrementViews,
  updateProduct,
  updateProductFlags,
} from '../controllers/productController.js';
import checkLogin from '../middleware/checkLogin.js';
import { objectId } from '../utils/validate.js';

const router = express.Router();

router.get('/', getProducts);
router.get('/admin/list', checkLogin, adminListProducts);
router.get('/admin/:id', checkLogin, objectId, adminGetProduct);
router.post('/bulk', checkLogin, createManyProducts);
router.get('/:id', objectId, getProductById);
router.post('/', checkLogin, createProduct);
router.put('/:id', checkLogin, objectId, updateProduct);
router.patch('/:id/flags', checkLogin, objectId, updateProductFlags);
router.patch('/:id/view', objectId, incrementViews);
router.delete('/:id', checkLogin, objectId, deleteProduct);

export default router;
