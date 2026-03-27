import express from 'express';
import {
  addOrderItems,
  getOrders,
  updateOrderStatus
} from '../controllers/orderController.js';
import { protect, authorize } from '../middleware/authMiddleware.js';

const router = express.Router();

router.route('/')
  .post(protect, addOrderItems)
  .get(protect, getOrders);

router.route('/:id/status')
  .put(protect, authorize('Admin', 'Manager'), updateOrderStatus);

export default router;
