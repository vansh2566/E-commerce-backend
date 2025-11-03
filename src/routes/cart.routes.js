import express from 'express';
import {
  getCart,
  addToCart,
  updateCartItem,
  removeFromCart,
  clearCart,
} from '../controllers/cart.controller.js';
import { authenticate } from '../middlewares/auth.middleware.js';
import { cartValidation, validate } from '../utils/validator.js';

const router = express.Router();

// All routes require authentication
router.use(authenticate);

router.get('/', getCart);
router.post('/', cartValidation, validate, addToCart);
router.put('/:itemId', updateCartItem);
router.delete('/:itemId', removeFromCart);
router.delete('/', clearCart);

export default router;
