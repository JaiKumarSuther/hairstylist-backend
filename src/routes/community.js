const express = require('express');
const router = express.Router();

const {
  getPosts,
  getPost,
  createPost,
  togglePostLike,
  addComment,
  toggleCommentLike,
  togglePostPin,
  createAnnouncement,
  reportPost
} = require('../controllers/communityController');

const { authenticateToken, optionalAuth } = require('../middleware/auth');
const { validate } = require('../middleware/validation');
const { postSchema, commentSchema } = require('../middleware/validation');
const { asyncHandler } = require('../middleware/errorHandler');

// Public routes
router.get('/posts', optionalAuth, asyncHandler(getPosts));
router.get('/posts/:id', optionalAuth, asyncHandler(getPost));

// Protected routes
router.post('/posts', authenticateToken, validate(postSchema), asyncHandler(createPost));
router.post('/posts/:id/like', authenticateToken, asyncHandler(togglePostLike));
router.post('/posts/:id/comments', authenticateToken, validate(commentSchema), asyncHandler(addComment));
router.post('/comments/:id/like', authenticateToken, asyncHandler(toggleCommentLike));
router.post('/posts/:id/report', authenticateToken, asyncHandler(reportPost));

// Moderator routes
router.post('/posts/:id/pin', authenticateToken, asyncHandler(togglePostPin));
router.post('/announcements', authenticateToken, validate(postSchema), asyncHandler(createAnnouncement));

module.exports = router;
