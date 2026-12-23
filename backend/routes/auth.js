const express = require('express');
const router = express.Router();

const authController = require('../controllers/authController');
const protect = require('../middleware/authMiddleware');

// Register and login
router.post('/register', authController.register);
router.post('/login', authController.login);

// Protected route: get current user
router.get('/me', protect, authController.getMe);

module.exports = router;