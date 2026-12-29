const db = require('../config/db');

class Cuisine {
    // Create a new cuisine
    static async create(cuisineData) {
        const { kitchen_id, name, description, price, category, is_available = true } = cuisineData;
        const query = 'INSERT INTO menu_items (kitchen_id, name, description, price, category, is_available) VALUES (?, ?, ?, ?, ?, ?)';
        const [result] = await db.query(query, [kitchen_id, name, description, price, category, is_available]);
        return result.insertId;
    }

    // Get all cuisines for a kitchen
    static async findByKitchen(kitchenId) {
        const query = 'SELECT * FROM menu_items WHERE kitchen_id = ? ORDER BY category, name';
        const [rows] = await db.query(query, [kitchenId]);
        return rows;
    }

    // Get cuisine by ID
    static async findById(id) {
        const query = 'SELECT * FROM menu_items WHERE id = ?';
        const [rows] = await db.query(query, [id]);
        return rows[0];
    }

    // Update cuisine
    static async update(id, cuisineData) {
        const { name, description, price, category, is_available } = cuisineData;
        const query = 'UPDATE menu_items SET name = ?, description = ?, price = ?, category = ?, is_available = ? WHERE id = ?';
        const [result] = await db.query(query, [name, description, price, category, is_available, id]);
        return result.affectedRows > 0;
    }

    // Delete cuisine
    static async delete(id) {
        const query = 'DELETE FROM menu_items WHERE id = ?';
        const [result] = await db.query(query, [id]);
        return result.affectedRows > 0;
    }

    // Update availability
    static async updateAvailability(id, is_available) {
        const query = 'UPDATE menu_items SET is_available = ? WHERE id = ?';
        const [result] = await db.query(query, [is_available, id]);
        return result.affectedRows > 0;
    }

    // Get all categories for a kitchen
    static async getCategories(kitchenId) {
        const query = 'SELECT DISTINCT category FROM menu_items WHERE kitchen_id = ? ORDER BY category';
        const [rows] = await db.query(query, [kitchenId]);
        return rows.map(row => row.category);
    }
}

module.exports = Cuisine;