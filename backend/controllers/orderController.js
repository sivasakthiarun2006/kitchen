const Order = require('../models/Order');

// Create order
exports.createOrder = async (req, res) => {
    try {
        const orderData = {
            user_id: req.user.id,
            ...req.body
        };

        const { items } = req.body;
        if (!items || items.length === 0) {
            return res.status(400).json({ message: 'Order must contain items' });
        }

        const orderId = await Order.create(orderData, items);
        res.status(201).json({ id: orderId, message: 'Order created successfully' });
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
};

// Get user orders
exports.getUserOrders = async (req, res) => {
    try {
        const orders = await Order.findByUser(req.user.id);
        res.json(orders);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
};

// Get order by ID
exports.getOrderById = async (req, res) => {
    try {
        const order = await Order.findById(req.params.id);
        if (!order) {
            return res.status(404).json({ message: 'Order not found' });
        }

        // Check if user owns this order
        if (order.user_id !== req.user.id) {
            return res.status(403).json({ message: 'Access denied' });
        }

        res.json(order);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
};

// Update order status (kitchen owner/admin only)
exports.updateOrderStatus = async (req, res) => {
    try {
        const { status } = req.body;
        const updated = await Order.updateStatus(req.params.id, status);
        
        if (!updated) {
            return res.status(404).json({ message: 'Order not found' });
        }

        res.json({ message: 'Order status updated successfully' });
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
};