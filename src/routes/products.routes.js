import express from 'express';
import {
  getAllProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
} from '../controllers/products.controller.js';
import { authenticate, authorize } from '../middlewares/auth.middleware.js';
import { productValidation, validate } from '../utils/validator.js';

const router = express.Router();

// Public routes
router.get('/', getAllProducts);
router.get('/:id', getProductById);

// Admin routes
router.post(
  '/',
  authenticate,
  authorize('admin'),
  productValidation,
  validate,
  createProduct
);
router.put('/:id', authenticate, authorize('admin'), updateProduct);
router.delete('/:id', authenticate, authorize('admin'), deleteProduct);

export default router;
