import asyncHandler from 'express-async-handler';
import Order from '../models/Order.js';
import Product from '../models/Product.js';

// @desc    Get dashboard analytics
// @route   GET /api/analytics
// @access  Private/Admin or Manager
const getAnalytics = asyncHandler(async (req, res) => {
  // Aggregate sales over the last 30 days (simplified)
  const salesData = await Order.aggregate([
    {
      $match: {
        status: 'Completed',
      },
    },
    {
      $group: {
        _id: { $dateToString: { format: '%Y-%m-%d', date: '$createdAt' } },
        revenue: { $sum: '$totalAmount' },
        orders: { $sum: 1 },
      },
    },
    { $sort: { _id: 1 } },
  ]);

  // Total KPIs
  const totalRevenueResult = await Order.aggregate([
    { $match: { status: 'Completed' } },
    { $group: { _id: null, totalRevenue: { $sum: '$totalAmount' } } }
  ]);
  const totalRevenue = totalRevenueResult.length > 0 ? totalRevenueResult[0].totalRevenue : 0;
  
  const totalOrders = await Order.countDocuments();
  const totalProducts = await Product.countDocuments();

  // Category Distribution for Recharts PieChart
  const categoryDistribution = await Product.aggregate([
    {
      $group: {
        _id: '$category',
        count: { $sum: 1 }
      }
    }
  ]);

  res.json({
    salesData: salesData.map(d => ({ date: d._id, revenue: d.revenue, orders: d.orders })),
    kpis: {
      totalRevenue,
      totalOrders,
      totalProducts
    },
    categoryDistribution: categoryDistribution.map(c => ({ name: c._id, value: c.count }))
  });
});

export { getAnalytics };
