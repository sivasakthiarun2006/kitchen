const db = require('../config/db');

class Kitchen {
    // Create a new kitchen
    static async create(kitchenData) {
        const { owner_id, name, description, cuisine_type, address, phone, opening_time, closing_time } = kitchenData;
        const query = 'INSERT INTO kitchens (owner_id, name, description, cuisine_type, address, phone, opening_time, closing_time) VALUES (?, ?, ?, ?, ?, ?, ?, ?)';
        const [result] = await db.query(query, [owner_id, name, description, cuisine_type, address, phone, opening_time, closing_time]);
        return result.insertId;
    }

    // Get all kitchens
    static async findAll() {
        const query = 'SELECT * FROM kitchens WHERE is_active = true';
        const [rows] = await db.query(query);
        return rows;
    }

    // Get kitchen by ID
    static async findById(id) {
        const query = 'SELECT * FROM kitchens WHERE id = ?';
        const [rows] = await db.query(query, [id]);
        return rows[0];
    }

    // Get menu items for a kitchen
    static async getMenuItems(kitchenId) {
        const query = 'SELECT * FROM menu_items WHERE kitchen_id = ? AND is_available = true';
        const [rows] = await db.query(query, [kitchenId]);
        return rows;
    }

    // Add menu item
    static async addMenuItem(itemData) {
        const { kitchen_id, name, description, price, category } = itemData;
        const query = 'INSERT INTO menu_items (kitchen_id, name, description, price, category) VALUES (?, ?, ?, ?, ?)';
        const [result] = await db.query(query, [kitchen_id, name, description, price, category]);
        return result.insertId;
    }

    // Update kitchen rating
    static async updateRating(kitchenId) {
        const query = 'UPDATE kitchens SET rating = (SELECT AVG(rating) FROM reviews WHERE kitchen_id = ?) WHERE id = ?';
        const [result] = await db.query(query, [kitchenId, kitchenId]);
        return result.affectedRows > 0;
    }
}

module.exports = Kitchen;