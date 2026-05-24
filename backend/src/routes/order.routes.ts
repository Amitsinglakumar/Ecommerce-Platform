import express from 'express';
import { protect, authorize } from '../middlewares/auth.middleware.js';
import {
  createOrder,
  getMyOrders,
  getOrderById,
  updateOrderStatus,
  getAllOrders,
} from '../controllers/order.controller.js';

const router = express.Router();

router.route('/')
  .post(protect as any, createOrder as any)
  .get(protect as any, authorize('admin') as any, getAllOrders as any);

router.get('/my-orders', protect as any, getMyOrders as any);

router.route('/:id')
  .get(protect as any, getOrderById as any)
  .put(protect as any, authorize('admin', 'seller') as any, updateOrderStatus as any);

export default router;
