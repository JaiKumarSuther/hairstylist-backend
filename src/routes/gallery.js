const express = require('express');
const router = express.Router();

const {
  getHairstyles,
  getHairstyle,
  toggleHairstyleFavorite,
  getFavoriteHairstyles,
  getHairstyleCategories
} = require('../controllers/galleryController');

const { authenticateToken, optionalAuth } = require('../middleware/auth');
const { asyncHandler } = require('../middleware/errorHandler');

// Public routes
router.get('/hairstyles', optionalAuth, asyncHandler(getHairstyles));
router.get('/hairstyles/:id', optionalAuth, asyncHandler(getHairstyle));
router.get('/categories', asyncHandler(getHairstyleCategories));

// Protected routes
router.post('/hairstyles/:id/favorite', authenticateToken, asyncHandler(toggleHairstyleFavorite));
router.get('/favorites', authenticateToken, asyncHandler(getFavoriteHairstyles));

module.exports = router;
