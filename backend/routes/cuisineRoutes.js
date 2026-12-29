const express = require('express');
const router = express.Router();
const cuisineController = require('../controllers/cuisineController');
const { authMiddleware, authorize } = require('../middleware/auth');

// @route   GET api/kitchens/:kitchenId/cuisines
// @desc    Get all cuisines for a kitchen
// @access  Public
router.get('/kitchens/:kitchenId/cuisines', cuisineController.getKitchenCuisines);

// @route   GET api/cuisines/:id
// @desc    Get cuisine by ID
// @access  Public
router.get('/cuisines/:id', cuisineController.getCuisineById);

// @route   POST api/kitchens/:kitchenId/cuisines
// @desc    Create a new cuisine
// @access  Private (kitchen owner only)
router.post(
    '/kitchens/:kitchenId/cuisines', 
    authMiddleware, 
    authorize('kitchen_owner', 'admin'), 
    cuisineController.createCuisine
);

// @route   PUT api/cuisines/:id
// @desc    Update cuisine
// @access  Private (kitchen owner only)
router.put(
    '/cuisines/:id', 
    authMiddleware, 
    authorize('kitchen_owner', 'admin'), 
    cuisineController.updateCuisine
);

// @route   DELETE api/cuisines/:id
// @desc    Delete cuisine
// @access  Private (kitchen owner only)
router.delete(
    '/cuisines/:id', 
    authMiddleware, 
    authorize('kitchen_owner', 'admin'), 
    cuisineController.deleteCuisine
);

// @route   PATCH api/cuisines/:id/availability
// @desc    Toggle cuisine availability
// @access  Private (kitchen owner only)
router.patch(
    '/cuisines/:id/availability', 
    authMiddleware, 
    authorize('kitchen_owner', 'admin'), 
    cuisineController.toggleAvailability
);

module.exports = router;