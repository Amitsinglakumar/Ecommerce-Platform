import express from 'express';
import { protect, authorize } from '../middlewares/auth.middleware.js';
import {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
} from '../controllers/product.controller.js';

const router = express.Router();

router.route('/')
  .get(getProducts as any)
  .post(protect as any, authorize('seller', 'admin') as any, createProduct as any);

router.route('/:id')
  .get(getProductById as any)
  .put(protect as any, updateProduct as any)
  .delete(protect as any, deleteProduct as any);

export default router;
