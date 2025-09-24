const express = require('express');
const router = express.Router();

const {
  getWorkshops,
  getWorkshop,
  registerForWorkshop,
  unregisterFromWorkshop,
  getMyRegistrations
} = require('../controllers/workshopController');

const { authenticateToken, optionalAuth } = require('../middleware/auth');
const { validateQuery } = require('../middleware/validation');
const { workshopFiltersSchema } = require('../middleware/validation');
const { asyncHandler } = require('../middleware/errorHandler');

// Public routes
router.get('/', optionalAuth, validateQuery(workshopFiltersSchema), asyncHandler(getWorkshops));
router.get('/:id', optionalAuth, asyncHandler(getWorkshop));

// Protected routes
router.post('/:id/register', authenticateToken, asyncHandler(registerForWorkshop));
router.delete('/:id/unregister', authenticateToken, asyncHandler(unregisterFromWorkshop));
router.get('/my/registrations', authenticateToken, asyncHandler(getMyRegistrations));

module.exports = router;
