const express = require('express');
const router = express.Router();
const protect = require('../middleware/authMiddleware');
const favoritesController = require('../controllers/favoritesController');

// All favorites routes require authentication
router.use(protect);

router.get('/', favoritesController.getFavorites);
router.post('/bulk-delete', favoritesController.removeMultipleFavorites);
router.post('/:petId', favoritesController.addFavorite);
router.delete('/:petId', favoritesController.removeFavorite);

module.exports = router;
