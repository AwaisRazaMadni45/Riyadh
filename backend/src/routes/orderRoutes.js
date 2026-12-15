import express from 'express';
import { createOrder, deleteOrder, getOrders } from '../controllers/orderController.js';
import checkLogin from '../middleware/checkLogin.js';
import { objectId } from '../utils/validate.js';

const router = express.Router();

router.get('/', checkLogin, getOrders);
router.post('/', checkLogin, createOrder);
router.delete('/:id', checkLogin, objectId, deleteOrder);

export default router;
