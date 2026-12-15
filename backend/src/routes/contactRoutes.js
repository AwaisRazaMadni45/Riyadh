import express from 'express';
import {
  deleteRequest,
  listRequests,
  submitRequest,
  updateRequestStatus,
} from '../controllers/contactController.js';
import checkLogin from '../middleware/checkLogin.js';
import { publicFormLimiter } from '../middleware/rateLimits.js';
import { objectId } from '../utils/validate.js';

const router = express.Router();

router.post('/', publicFormLimiter, submitRequest);
router.get('/', checkLogin, listRequests);
router.patch('/:id', checkLogin, objectId, updateRequestStatus);
router.delete('/:id', checkLogin, objectId, deleteRequest);

export default router;
