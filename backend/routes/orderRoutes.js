const express = require('express');
const router = express.Router();
const orderController = require('../controllers/orderController');
const { authMiddleware, authorize } = require('../middleware/auth');

// @route   POST api/orders
// @desc    Create an order
// @access  Private
router.post('/', authMiddleware, orderController.createOrder);

// @route   GET api/orders/myorders
// @desc    Get current user's orders
// @access  Private
router.get('/myorders', authMiddleware, orderController.getUserOrders);

// @route   GET api/orders/:id
// @desc    Get order by ID
// @access  Private
router.get('/:id', authMiddleware, orderController.getOrderById);

// @route   PUT api/orders/:id/status
// @desc    Update order status
// @access  Private (kitchen_owner/admin only)
router.put('/:id/status', authMiddleware, authorize('kitchen_owner', 'admin'), orderController.updateOrderStatus);

module.exports = router;