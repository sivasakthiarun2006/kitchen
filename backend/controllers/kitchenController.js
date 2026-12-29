const Kitchen = require('../models/Kitchen');
const db = require('../config/db');

// Get all kitchens
exports.getAllKitchens = async (req, res) => {
    try {
        const kitchens = await Kitchen.findAll();
        res.json(kitchens);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
};

// Get kitchen by ID
exports.getKitchenById = async (req, res) => {
    try {
        const kitchen = await Kitchen.findById(req.params.id);
        if (!kitchen) {
            return res.status(404).json({ message: 'Kitchen not found' });
        }

        // Get menu items
        const menuItems = await Kitchen.getMenuItems(req.params.id);
        
        res.json({
            ...kitchen,
            menuItems
        });
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
};

// Create kitchen (kitchen owner only)
exports.createKitchen = async (req, res) => {
    try {
        const kitchenData = {
            owner_id: req.user.id,
            ...req.body
        };

        const kitchenId = await Kitchen.create(kitchenData);
        res.status(201).json({ id: kitchenId, message: 'Kitchen created successfully' });
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
};

// Add menu item
exports.addMenuItem = async (req, res) => {
    try {
        // Check if kitchen belongs to user
        const kitchen = await Kitchen.findById(req.params.kitchenId);
        if (!kitchen || kitchen.owner_id !== req.user.id) {
            return res.status(403).json({ message: 'Access denied' });
        }

        const itemData = {
            kitchen_id: req.params.kitchenId,
            ...req.body
        };

        const itemId = await Kitchen.addMenuItem(itemData);
        res.status(201).json({ id: itemId, message: 'Menu item added successfully' });
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
};

// Get kitchens owned by current user
exports.getOwnerKitchens = async (req, res) => {
    try {
        const query = 'SELECT * FROM kitchens WHERE owner_id = ? AND is_active = true';
        const [rows] = await db.query(query, [req.user.id]);
        res.json(rows);
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ message: 'Server error' });
    }
};