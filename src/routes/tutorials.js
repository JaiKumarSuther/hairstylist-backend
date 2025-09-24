const express = require('express');
const router = express.Router();

const {
  getTutorials,
  getTutorial,
  updateTutorialProgress,
  getMyTutorialProgress,
  getTutorialCategories
} = require('../controllers/tutorialController');

const { authenticateToken, optionalAuth } = require('../middleware/auth');
const { validate } = require('../middleware/validation');
const { asyncHandler } = require('../middleware/errorHandler');

// Public routes
router.get('/', optionalAuth, asyncHandler(getTutorials));
router.get('/:id', optionalAuth, asyncHandler(getTutorial));
router.get('/categories', asyncHandler(getTutorialCategories));

// Protected routes
router.put('/:id/progress', authenticateToken, asyncHandler(updateTutorialProgress));
router.get('/my/progress', authenticateToken, asyncHandler(getMyTutorialProgress));

module.exports = router;
