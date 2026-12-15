import express from 'express';
import { getSettings, updateSettings } from '../controllers/settingsController.js';
import checkLogin from '../middleware/checkLogin.js';

const router = express.Router();

router.get('/', getSettings);
router.put('/', checkLogin, updateSettings);

export default router;
