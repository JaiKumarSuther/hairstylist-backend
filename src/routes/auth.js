const express = require('express');
const router = express.Router();

const {
  signup,
  login,
  getMe,
  updateProfile,
  changePassword,
  deleteAccount,
  forgotPassword,
  resetPassword
} = require('../controllers/authController');

const { authenticateToken } = require('../middleware/auth');
const { validate, signupSchema, loginSchema, updateUserSchema } = require('../middleware/validation');
const { authLimiter } = require('../middleware/rateLimiter');
const { asyncHandler } = require('../middleware/errorHandler');

// Public routes
router.post('/signup', authLimiter, validate(signupSchema), asyncHandler(signup));
router.post('/login', authLimiter, validate(loginSchema), asyncHandler(login));
router.post('/forgot-password', authLimiter, asyncHandler(forgotPassword));
router.post('/reset-password', authLimiter, asyncHandler(resetPassword));

// Protected routes
router.get('/me', authenticateToken, asyncHandler(getMe));
router.put('/profile', authenticateToken, validate(updateUserSchema), asyncHandler(updateProfile));
router.put('/change-password', authenticateToken, asyncHandler(changePassword));
router.delete('/account', authenticateToken, asyncHandler(deleteAccount));

module.exports = router;
