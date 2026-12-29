const express = require('express');
const router = express.Router();
const kitchenController = require('../controllers/kitchenController');
const { authMiddleware, authorize } = require('../middleware/auth');

// @route   GET api/kitchens
// @desc    Get all kitchens
// @access  Public
router.get('/', kitchenController.getAllKitchens);

// @route   GET api/kitchens/:id
// @desc    Get kitchen by ID
// @access  Public
router.get('/:id', kitchenController.getKitchenById);

// @route   POST api/kitchens
// @desc    Create a kitchen
// @access  Private (kitchen_owner only)
router.post('/', authMiddleware, authorize('kitchen_owner'), kitchenController.createKitchen);

// @route   POST api/kitchens/:kitchenId/menu
// @desc    Add menu item to kitchen
// @access  Private (kitchen_owner only)
router.post('/:kitchenId/menu', authMiddleware, authorize('kitchen_owner'), kitchenController.addMenuItem);
// @route   GET api/kitchens/owner
// @desc    Get kitchens owned by current user
// @access  Private
router.get('/owner', authMiddleware, kitchenController.getOwnerKitchens);
module.exports = router;