import express from 'express';
import { getSubscribers, subscribe } from '../controllers/newsletterController.js';
import checkLogin from '../middleware/checkLogin.js';
import { publicFormLimiter } from '../middleware/rateLimits.js';

const router = express.Router();

router.post('/', publicFormLimiter, subscribe);
router.get('/', checkLogin, getSubscribers);

export default router;
