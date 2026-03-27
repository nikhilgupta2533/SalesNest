import asyncHandler from 'express-async-handler';
import Order from '../models/Order.js';

// @desc    Create new order
// @route   POST /api/orders
// @access  Private
const addOrderItems = asyncHandler(async (req, res) => {
  const { products, totalAmount, customerEmail } = req.body;

  if (products && products.length === 0) {
    res.status(400);
    throw new Error('No order items');
  } else {
    const order = new Order({
      customerEmail: customerEmail || 'customer@salesnest.com',
      products,
      user: req.user._id,
      totalAmount,
    });
    const createdOrder = await order.save();
    res.status(201).json(createdOrder);
  }
});

// @desc    Get logged in user orders or all orders depending on role
// @route   GET /api/orders
// @access  Private
const getOrders = asyncHandler(async (req, res) => {
  // If user is Admin or Manager, fetch all orders.
  // If user is Salesperson, fetch only their orders.
  let query = {};
  if (req.user.role === 'Salesperson') {
    query.user = req.user._id;
  }

  // Optimized query finding orders
  const orders = await Order.find(query).populate('user', 'id name').sort({ createdAt: -1 });
  res.json(orders);
});

// @desc    Update order status
// @route   PUT /api/orders/:id/status
// @access  Private/Admin or Manager
const updateOrderStatus = asyncHandler(async (req, res) => {
  const order = await Order.findById(req.params.id);

  if (order) {
    order.status = req.body.status || order.status;
    const updatedOrder = await order.save();
    res.json(updatedOrder);
  } else {
    res.status(404);
    throw new Error('Order not found');
  }
});

export { addOrderItems, getOrders, updateOrderStatus };
