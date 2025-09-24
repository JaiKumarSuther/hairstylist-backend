const express = require('express');
const router = express.Router();

const {
  getChatSessions,
  getChatSession,
  sendMessage,
  deleteChatSession,
  getQuickSuggestions
} = require('../controllers/chatController');

const { authenticateToken } = require('../middleware/auth');
const { validate } = require('../middleware/validation');
const { messageSchema } = require('../middleware/validation');
const { asyncHandler } = require('../middleware/errorHandler');

// All routes are protected
router.use(authenticateToken);

router.get('/sessions', asyncHandler(getChatSessions));
router.get('/sessions/:id', asyncHandler(getChatSession));
router.post('/message', validate(messageSchema), asyncHandler(sendMessage));
router.delete('/sessions/:id', asyncHandler(deleteChatSession));
router.get('/suggestions', asyncHandler(getQuickSuggestions));

module.exports = router;
