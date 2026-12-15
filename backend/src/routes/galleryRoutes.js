import express from 'express';
import {
  createGalleryPhoto,
  createManyGalleryPhotos,
  deleteGalleryPhoto,
  getGalleryPhotos,
  updateGalleryPhoto,
} from '../controllers/galleryController.js';
import checkLogin from '../middleware/checkLogin.js';
import { objectId } from '../utils/validate.js';

const router = express.Router();

router.get('/', getGalleryPhotos);
router.post('/', checkLogin, createGalleryPhoto);
router.post('/bulk', checkLogin, createManyGalleryPhotos);
router.put('/:id', checkLogin, objectId, updateGalleryPhoto);
router.delete('/:id', checkLogin, objectId, deleteGalleryPhoto);

export default router;
