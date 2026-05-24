import express from 'express';
import { protect, authorize } from '../middlewares/auth.middleware.js';
import {
  getCategories,
  createCategory,
  updateCategory,
  deleteCategory,
} from '../controllers/category.controller.js';

const router = express.Router();

router.route('/')
  .get(getCategories as any)
  .post(protect as any, authorize('admin') as any, createCategory as any);

router.route('/:id')
  .put(protect as any, authorize('admin') as any, updateCategory as any)
  .delete(protect as any, authorize('admin') as any, deleteCategory as any);

export default router;
