import multer from 'multer';
import { CloudinaryStorage } from 'multer-storage-cloudinary';
import { cloudinary } from './cloudinary.js';
import { AppError } from './AppError.js';

const ALLOWED_TYPES = ['image/jpeg', 'image/png', 'image/webp'];

const storage = new CloudinaryStorage({
  cloudinary,
  params: async () => ({
    folder: process.env.CLOUDINARY_FOLDER || 'adnan-tailoring',
    allowed_formats: ['jpg', 'jpeg', 'png', 'webp'],
    transformation: [{ width: 1600, crop: 'limit', quality: 'auto', fetch_format: 'auto' }],
  }),
});

export const MAX_IMAGES_PER_UPLOAD = 8;

const imageUpload = multer({
  storage,
  fileFilter: (req, file, cb) => {
    if (ALLOWED_TYPES.includes(file.mimetype)) return cb(null, true);
    cb(new AppError(400, 'INVALID_FILE_TYPE', 'Only JPG, PNG and WebP images are allowed'));
  },
  limits: { fileSize: 8 * 1024 * 1024, files: MAX_IMAGES_PER_UPLOAD },
});

export default imageUpload;
