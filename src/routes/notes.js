const express = require('express');
const { authenticateToken } = require('../middleware/auth');
const {
  getNotes,
  createNote,
  getNote,
  updateNote,
  deleteNote,
  toggleNoteFavorite,
  getFavoriteNotes,
  getNoteCategories
} = require('../controllers/notesController');

const router = express.Router();

// All routes require authentication
router.use(authenticateToken);

// Note routes
router.route('/')
  .get(getNotes)
  .post(createNote);

router.route('/favorites')
  .get(getFavoriteNotes);

router.route('/categories')
  .get(getNoteCategories);

router.route('/:id')
  .get(getNote)
  .put(updateNote)
  .delete(deleteNote);

router.route('/:id/favorite')
  .post(toggleNoteFavorite);

module.exports = router;
