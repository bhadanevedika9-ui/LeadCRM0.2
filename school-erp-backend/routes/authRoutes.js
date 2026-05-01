const express = require('express');
const authController = require('../controllers/authController');
const authMiddleware = require('../middleware/authMiddleware');
const { validateRegister, validateLogin, handleValidationErrors } = require('../validators/authValidator');
const { authLimiter } = require('../middleware/rateLimitMiddleware');

const router = express.Router();

// Public routes
router.post('/register-school', validateRegister, handleValidationErrors, authLimiter, authController.registerSchool);
router.post('/login', validateLogin, handleValidationErrors, authLimiter, authController.login);
router.post('/refresh-token', authController.refreshToken);
router.post('/forgot-password', authController.forgotPassword);
router.post('/reset-password', authController.resetPassword);

// Protected routes
router.get('/me', authMiddleware, authController.getCurrentUser);
router.post('/logout', authMiddleware, authController.logout);

module.exports = router;
