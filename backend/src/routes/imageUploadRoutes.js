import express from 'express';
import { removeImage, requireStorage, uploadImages } from '../controllers/uploadController.js';
import checkLogin from '../middleware/checkLogin.js';
import imageUpload, { MAX_IMAGES_PER_UPLOAD } from '../utils/imageUpload.js';

const router = express.Router();

router.post('/', checkLogin, requireStorage, imageUpload.array('images', MAX_IMAGES_PER_UPLOAD), uploadImages);
router.delete('/', checkLogin, removeImage);

export default router;
