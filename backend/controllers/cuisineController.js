const Cuisine = require('../models/Cuisine');
const Kitchen = require('../models/Kitchen');

// Get all cuisines for a kitchen
exports.getKitchenCuisines = async (req, res) => {
    try {
        const { kitchenId } = req.params;
        const cuisines = await Cuisine.findByKitchen(kitchenId);
        const categories = await Cuisine.getCategories(kitchenId);
        
        res.json({
            cuisines,
            categories
        });
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ message: 'Server error' });
    }
};

// Get single cuisine
exports.getCuisineById = async (req, res) => {
    try {
        const cuisine = await Cuisine.findById(req.params.id);
        if (!cuisine) {
            return res.status(404).json({ message: 'Cuisine not found' });
        }
        res.json(cuisine);
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ message: 'Server error' });
    }
};

// Create cuisine (kitchen owner only)
exports.createCuisine = async (req, res) => {
    try {
        const { kitchenId } = req.params;
        
        // Check if kitchen exists and belongs to the owner
        const kitchen = await Kitchen.findById(kitchenId);
        if (!kitchen) {
            return res.status(404).json({ message: 'Kitchen not found' });
        }
        
        // Verify ownership
        if (kitchen.owner_id !== req.user.id) {
            return res.status(403).json({ message: 'You do not own this kitchen' });
        }

        const cuisineData = {
            kitchen_id: parseInt(kitchenId),
            ...req.body
        };

        // Validate required fields
        if (!cuisineData.name || !cuisineData.price) {
            return res.status(400).json({ message: 'Name and price are required' });
        }

        const cuisineId = await Cuisine.create(cuisineData);
        
        // Get the created cuisine
        const newCuisine = await Cuisine.findById(cuisineId);
        
        res.status(201).json({
            success: true,
            message: 'Cuisine added successfully',
            cuisine: newCuisine
        });
    } catch (err) {
        console.error('Error creating cuisine:', err);
        res.status(500).json({ message: 'Server error' });
    }
};

// Update cuisine
exports.updateCuisine = async (req, res) => {
    try {
        const cuisine = await Cuisine.findById(req.params.id);
        if (!cuisine) {
            return res.status(404).json({ message: 'Cuisine not found' });
        }

        // Check if the kitchen belongs to the owner
        const kitchen = await Kitchen.findById(cuisine.kitchen_id);
        if (kitchen.owner_id !== req.user.id) {
            return res.status(403).json({ message: 'You do not own this kitchen' });
        }

        const updated = await Cuisine.update(req.params.id, req.body);
        if (updated) {
            const updatedCuisine = await Cuisine.findById(req.params.id);
            res.json({
                success: true,
                message: 'Cuisine updated successfully',
                cuisine: updatedCuisine
            });
        } else {
            res.status(400).json({ message: 'Failed to update cuisine' });
        }
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ message: 'Server error' });
    }
};

// Delete cuisine
exports.deleteCuisine = async (req, res) => {
    try {
        const cuisine = await Cuisine.findById(req.params.id);
        if (!cuisine) {
            return res.status(404).json({ message: 'Cuisine not found' });
        }

        // Check if the kitchen belongs to the owner
        const kitchen = await Kitchen.findById(cuisine.kitchen_id);
        if (kitchen.owner_id !== req.user.id) {
            return res.status(403).json({ message: 'You do not own this kitchen' });
        }

        const deleted = await Cuisine.delete(req.params.id);
        if (deleted) {
            res.json({
                success: true,
                message: 'Cuisine deleted successfully'
            });
        } else {
            res.status(400).json({ message: 'Failed to delete cuisine' });
        }
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ message: 'Server error' });
    }
};

// Toggle availability
exports.toggleAvailability = async (req, res) => {
    try {
        const cuisine = await Cuisine.findById(req.params.id);
        if (!cuisine) {
            return res.status(404).json({ message: 'Cuisine not found' });
        }

        // Check if the kitchen belongs to the owner
        const kitchen = await Kitchen.findById(cuisine.kitchen_id);
        if (kitchen.owner_id !== req.user.id) {
            return res.status(403).json({ message: 'You do not own this kitchen' });
        }

        const { is_available } = req.body;
        const updated = await Cuisine.updateAvailability(req.params.id, is_available);
        
        if (updated) {
            res.json({
                success: true,
                message: `Cuisine ${is_available ? 'available' : 'unavailable'} successfully`
            });
        } else {
            res.status(400).json({ message: 'Failed to update availability' });
        }
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ message: 'Server error' });
    }
};