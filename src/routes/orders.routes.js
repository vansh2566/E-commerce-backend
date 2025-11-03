import express from 'express';
import {
  createOrder,
  getAllOrders,
  getOrderById,
  updateOrderStatus,
} from '../controllers/orders.controller.js';
import { authenticate, authorize } from '../middlewares/auth.middleware.js';
import { orderValidation, validate } from '../utils/validator.js';

const router = express.Router();

// All routes require authentication
router.use(authenticate);

router.post('/', orderValidation, validate, createOrder);
router.get('/', getAllOrders);
router.get('/:id', getOrderById);
router.patch('/:id/status', authorize('admin'), updateOrderStatus);

export default router;
