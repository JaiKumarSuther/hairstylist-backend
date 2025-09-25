const prisma = require('../config/database');
const { asyncHandler, NotFoundError, ValidationError } = require('../middleware/errorHandler');

// @desc    Get user's notes
// @route   GET /api/notes
// @access  Private
const getNotes = asyncHandler(async (req, res) => {
  const userId = req.user.id;
  const { category, search, page = 1, limit = 20 } = req.query;

  const skip = (page - 1) * limit;
  const take = parseInt(limit);

  const where = { userId };

  if (category && category !== 'All') {
    where.category = category;
  }

  if (search) {
    where.OR = [
      { title: { contains: search, mode: 'insensitive' } },
      { content: { contains: search, mode: 'insensitive' } },
      { tags: { hasSome: [search] } }
    ];
  }

  const notes = await prisma.note.findMany({
    where,
    orderBy: { updatedAt: 'desc' },
    skip,
    take
  });

  const total = await prisma.note.count({ where });

  res.json({
    success: true,
    data: {
      notes,
      pagination: {
        page: parseInt(page),
        limit: take,
        total,
        totalPages: Math.ceil(total / take)
      }
    }
  });
});

// @desc    Create new note
// @route   POST /api/notes
// @access  Private
const createNote = asyncHandler(async (req, res) => {
  const { title, content, category = 'General', tags = [] } = req.body;
  const userId = req.user.id;

  if (!title || !content) {
    throw new ValidationError('Title and content are required');
  }

  const note = await prisma.note.create({
    data: {
      title,
      content,
      category,
      tags,
      userId,
      isFavorite: false
    }
  });

  res.status(201).json({
    success: true,
    message: 'Note created successfully',
    data: note
  });
});

// @desc    Get single note
// @route   GET /api/notes/:id
// @access  Private
const getNote = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const userId = req.user.id;

  const note = await prisma.note.findFirst({
    where: { id, userId }
  });

  if (!note) {
    throw new NotFoundError('Note not found');
  }

  res.json({
    success: true,
    data: note
  });
});

// @desc    Update note
// @route   PUT /api/notes/:id
// @access  Private
const updateNote = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const { title, content, category, tags } = req.body;
  const userId = req.user.id;

  const note = await prisma.note.findFirst({
    where: { id, userId }
  });

  if (!note) {
    throw new NotFoundError('Note not found');
  }

  const updatedNote = await prisma.note.update({
    where: { id },
    data: {
      title: title || note.title,
      content: content || note.content,
      category: category || note.category,
      tags: tags || note.tags,
      updatedAt: new Date()
    }
  });

  res.json({
    success: true,
    message: 'Note updated successfully',
    data: updatedNote
  });
});

// @desc    Delete note
// @route   DELETE /api/notes/:id
// @access  Private
const deleteNote = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const userId = req.user.id;

  const note = await prisma.note.findFirst({
    where: { id, userId }
  });

  if (!note) {
    throw new NotFoundError('Note not found');
  }

  await prisma.note.delete({
    where: { id }
  });

  res.json({
    success: true,
    message: 'Note deleted successfully'
  });
});

// @desc    Toggle note favorite
// @route   POST /api/notes/:id/favorite
// @access  Private
const toggleNoteFavorite = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const userId = req.user.id;

  const note = await prisma.note.findFirst({
    where: { id, userId }
  });

  if (!note) {
    throw new NotFoundError('Note not found');
  }

  const updatedNote = await prisma.note.update({
    where: { id },
    data: { isFavorite: !note.isFavorite }
  });

  res.json({
    success: true,
    message: `Note ${updatedNote.isFavorite ? 'added to' : 'removed from'} favorites`,
    data: { isFavorite: updatedNote.isFavorite }
  });
});

// @desc    Get favorite notes
// @route   GET /api/notes/favorites
// @access  Private
const getFavoriteNotes = asyncHandler(async (req, res) => {
  const userId = req.user.id;

  const notes = await prisma.note.findMany({
    where: { userId, isFavorite: true },
    orderBy: { updatedAt: 'desc' }
  });

  res.json({
    success: true,
    data: notes
  });
});

// @desc    Get note categories
// @route   GET /api/notes/categories
// @access  Private
const getNoteCategories = asyncHandler(async (req, res) => {
  const userId = req.user.id;

  const categories = await prisma.note.groupBy({
    by: ['category'],
    where: { userId },
    _count: { id: true },
    orderBy: { _count: { id: 'desc' } }
  });

  const transformedCategories = categories.map(cat => ({
    name: cat.category,
    count: cat._count.id
  }));

  res.json({
    success: true,
    data: transformedCategories
  });
});

module.exports = {
  getNotes,
  createNote,
  getNote,
  updateNote,
  deleteNote,
  toggleNoteFavorite,
  getFavoriteNotes,
  getNoteCategories
};
