import express from 'express';
import {
  adminListReviews,
  createReview,
  deleteReview,
  getReviews,
  updateReview,
} from '../controllers/reviewController.js';
import checkLogin from '../middleware/checkLogin.js';
import { objectId } from '../utils/validate.js';

const router = express.Router();

router.get('/', getReviews);
router.get('/admin/list', checkLogin, adminListReviews);
router.post('/', checkLogin, createReview);
router.put('/:id', checkLogin, objectId, updateReview);
router.delete('/:id', checkLogin, objectId, deleteReview);

export default router;
