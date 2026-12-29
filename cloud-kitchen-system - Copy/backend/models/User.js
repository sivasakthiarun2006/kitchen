const db = require('../config/db');

class User {
    // Create a new user
    static async create(userData) {
        const { name, email, password, phone, role = 'customer' } = userData;
        const query = 'INSERT INTO users (name, email, password, phone, role) VALUES (?, ?, ?, ?, ?)';
        const [result] = await db.query(query, [name, email, password, phone, role]);
        return result.insertId;
    }

    // Find user by email
    static async findByEmail(email) {
        const query = 'SELECT * FROM users WHERE email = ?';
        const [rows] = await db.query(query, [email]);
        return rows[0];
    }

    // Find user by ID
    static async findById(id) {
        const query = 'SELECT id, name, email, phone, address, role FROM users WHERE id = ?';
        const [rows] = await db.query(query, [id]);
        return rows[0];
    }

    // Update user
    static async update(id, userData) {
        const { name, phone, address } = userData;
        const query = 'UPDATE users SET name = ?, phone = ?, address = ? WHERE id = ?';
        const [result] = await db.query(query, [name, phone, address, id]);
        return result.affectedRows > 0;
    }
}

module.exports = User;