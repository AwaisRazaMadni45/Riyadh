import express from 'express';
import { changePassword, getMe, getStats, loginAdmin } from '../controllers/adminController.js';
import checkLogin from '../middleware/checkLogin.js';
import { loginLimiter } from '../middleware/rateLimits.js';

const router = express.Router();

router.post('/login', loginLimiter, loginAdmin);
router.get('/me', checkLogin, getMe);
router.get('/stats', checkLogin, getStats);
router.put('/password', checkLogin, loginLimiter, changePassword);

export default router;
