const prisma = require('../config/database');
const { asyncHandler, NotFoundError } = require('../middleware/errorHandler');

// @desc    Get all hairstyles
// @route   GET /api/gallery/hairstyles
// @access  Public
const getHairstyles = asyncHandler(async (req, res) => {
  const { category, difficulty, search, page = 1, limit = 12 } = req.query;
  const skip = (page - 1) * limit;
  const take = parseInt(limit);

  const where = {};
  if (category && category !== 'all') {
    where.category = category;
  }
  if (difficulty && difficulty !== 'all') {
    where.difficulty = difficulty;
  }
  if (search) {
    where.OR = [
      { title: { contains: search, mode: 'insensitive' } },
      { category: { contains: search, mode: 'insensitive' } }
    ];
  }

  const hairstyles = await prisma.hairstyle.findMany({
    where,
    include: {
      favorites: {
        where: req.user ? { userId: req.user.id } : { userId: 'none' }
      }
    },
    orderBy: { createdAt: 'desc' },
    skip,
    take
  });

  const total = await prisma.hairstyle.count({ where });

  // Transform hairstyles to include favorite status
  const transformedHairstyles = hairstyles.map(hairstyle => ({
    id: hairstyle.id,
    title: hairstyle.title,
    image: hairstyle.image,
    category: hairstyle.category,
    difficulty: hairstyle.difficulty,
    duration: hairstyle.duration,
    instructions: hairstyle.instructions,
    favorited: req.user ? hairstyle.favorites.length > 0 : false,
    createdAt: hairstyle.createdAt,
    updatedAt: hairstyle.updatedAt
  }));

  res.json({
    success: true,
    data: {
      hairstyles: transformedHairstyles,
      pagination: {
        page: parseInt(page),
        limit: take,
        total,
        totalPages: Math.ceil(total / take)
      }
    }
  });
});

// @desc    Get single hairstyle
// @route   GET /api/gallery/hairstyles/:id
// @access  Public
const getHairstyle = asyncHandler(async (req, res) => {
  const { id } = req.params;

  const hairstyle = await prisma.hairstyle.findUnique({
    where: { id },
    include: {
      favorites: {
        where: req.user ? { userId: req.user.id } : { userId: 'none' }
      }
    }
  });

  if (!hairstyle) {
    throw new NotFoundError('Hairstyle not found');
  }

  const transformedHairstyle = {
    id: hairstyle.id,
    title: hairstyle.title,
    image: hairstyle.image,
    category: hairstyle.category,
    difficulty: hairstyle.difficulty,
    duration: hairstyle.duration,
    instructions: hairstyle.instructions,
    favorited: req.user ? hairstyle.favorites.length > 0 : false,
    createdAt: hairstyle.createdAt,
    updatedAt: hairstyle.updatedAt
  };

  res.json({
    success: true,
    data: transformedHairstyle
  });
});

// @desc    Toggle hairstyle favorite
// @route   POST /api/gallery/hairstyles/:id/favorite
// @access  Private
const toggleHairstyleFavorite = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const userId = req.user.id;

  // Check if hairstyle exists
  const hairstyle = await prisma.hairstyle.findUnique({
    where: { id }
  });

  if (!hairstyle) {
    throw new NotFoundError('Hairstyle not found');
  }

  // Check if already favorited
  const existingFavorite = await prisma.hairstyleFavorite.findUnique({
    where: {
      userId_hairstyleId: {
        userId,
        hairstyleId: id
      }
    }
  });

  if (existingFavorite) {
    // Remove favorite
    await prisma.hairstyleFavorite.delete({
      where: { id: existingFavorite.id }
    });

    res.json({
      success: true,
      message: 'Removed from favorites',
      data: { favorited: false }
    });
  } else {
    // Add favorite
    await prisma.hairstyleFavorite.create({
      data: {
        userId,
        hairstyleId: id
      }
    });

    res.json({
      success: true,
      message: 'Added to favorites',
      data: { favorited: true }
    });
  }
});

// @desc    Get user's favorite hairstyles
// @route   GET /api/gallery/favorites
// @access  Private
const getFavoriteHairstyles = asyncHandler(async (req, res) => {
  const userId = req.user.id;

  const favorites = await prisma.hairstyleFavorite.findMany({
    where: { userId },
    include: {
      hairstyle: true
    },
    orderBy: { createdAt: 'desc' }
  });

  const hairstyles = favorites.map(fav => ({
    id: fav.hairstyle.id,
    title: fav.hairstyle.title,
    image: fav.hairstyle.image,
    category: fav.hairstyle.category,
    difficulty: fav.hairstyle.difficulty,
    duration: fav.hairstyle.duration,
    instructions: fav.hairstyle.instructions,
    favorited: true,
    createdAt: fav.hairstyle.createdAt,
    updatedAt: fav.hairstyle.updatedAt
  }));

  res.json({
    success: true,
    data: hairstyles
  });
});

// @desc    Get hairstyle categories
// @route   GET /api/gallery/categories
// @access  Public
const getHairstyleCategories = asyncHandler(async (req, res) => {
  const categories = await prisma.hairstyle.groupBy({
    by: ['category'],
    _count: {
      id: true
    },
    orderBy: {
      _count: {
        id: 'desc'
      }
    }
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
  getHairstyles,
  getHairstyle,
  toggleHairstyleFavorite,
  getFavoriteHairstyles,
  getHairstyleCategories
};
