const db = require('../config/db');

class Order {
    // Create a new order
    static async create(orderData, items) {
        const connection = await db.getConnection();
        await connection.beginTransaction();

        try {
            // Insert order
            const { user_id, kitchen_id, total_amount, delivery_address, payment_method } = orderData;
            const orderQuery = 'INSERT INTO orders (user_id, kitchen_id, total_amount, delivery_address, payment_method) VALUES (?, ?, ?, ?, ?)';
            const [orderResult] = await connection.query(orderQuery, [user_id, kitchen_id, total_amount, delivery_address, payment_method]);
            const orderId = orderResult.insertId;

            // Insert order items
            for (const item of items) {
                const itemQuery = 'INSERT INTO order_items (order_id, menu_item_id, quantity, price) VALUES (?, ?, ?, ?)';
                await connection.query(itemQuery, [orderId, item.menu_item_id, item.quantity, item.price]);
            }

            await connection.commit();
            return orderId;
        } catch (error) {
            await connection.rollback();
            throw error;
        } finally {
            connection.release();
        }
    }

    // Get orders by user
    static async findByUser(userId) {
        const query = `
            SELECT o.*, k.name as kitchen_name 
            FROM orders o 
            JOIN kitchens k ON o.kitchen_id = k.id 
            WHERE o.user_id = ? 
            ORDER BY o.order_date DESC
        `;
        const [rows] = await db.query(query, [userId]);
        return rows;
    }

    // Get order details with items
    static async findById(orderId) {
        const orderQuery = 'SELECT o.*, k.name as kitchen_name FROM orders o JOIN kitchens k ON o.kitchen_id = k.id WHERE o.id = ?';
        const [orders] = await db.query(orderQuery, [orderId]);
        
        if (orders.length === 0) return null;

        const itemsQuery = `
            SELECT oi.*, mi.name, mi.description 
            FROM order_items oi 
            JOIN menu_items mi ON oi.menu_item_id = mi.id 
            WHERE oi.order_id = ?
        `;
        const [items] = await db.query(itemsQuery, [orderId]);

        return {
            ...orders[0],
            items
        };
    }

    // Update order status
    static async updateStatus(orderId, status) {
        const query = 'UPDATE orders SET status = ? WHERE id = ?';
        const [result] = await db.query(query, [status, orderId]);
        return result.affectedRows > 0;
    }
}

module.exports = Order;