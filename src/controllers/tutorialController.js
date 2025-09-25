const prisma = require('../config/database');
const { asyncHandler, NotFoundError } = require('../middleware/errorHandler');

// @desc    Get all tutorials
// @route   GET /api/tutorials
// @access  Public
const getTutorials = asyncHandler(async (req, res) => {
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
      { description: { contains: search, mode: 'insensitive' } },
      { instructor: { contains: search, mode: 'insensitive' } }
    ];
  }

  const tutorials = await prisma.tutorial.findMany({
    where,
    include: {
      progress: {
        where: req.user ? { userId: req.user.id } : { userId: 'none' }
      },
      favorites: {
        where: req.user ? { userId: req.user.id } : { userId: 'none' }
      }
    },
    orderBy: { createdAt: 'desc' },
    skip,
    take
  });

  const total = await prisma.tutorial.count({ where });

  // Transform tutorials to include progress and favorites
  const transformedTutorials = tutorials.map(tutorial => {
    const userProgress = tutorial.progress[0];
    const isFavorited = req.user ? tutorial.favorites.length > 0 : false;
    
    return {
      id: tutorial.id,
      title: tutorial.title,
      description: tutorial.description,
      videoUrl: tutorial.videoUrl,
      thumbnail: tutorial.thumbnail,
      duration: tutorial.duration,
      difficulty: tutorial.difficulty,
      category: tutorial.category,
      instructor: tutorial.instructor,
      instructorId: tutorial.instructorId,
      progress: userProgress ? userProgress.progress : 0,
      favorited: isFavorited,
      createdAt: tutorial.createdAt,
      updatedAt: tutorial.updatedAt
    };
  });

  res.json({
    success: true,
    data: {
      tutorials: transformedTutorials,
      pagination: {
        page: parseInt(page),
        limit: take,
        total,
        totalPages: Math.ceil(total / take)
      }
    }
  });
});

// @desc    Get single tutorial
// @route   GET /api/tutorials/:id
// @access  Public
const getTutorial = asyncHandler(async (req, res) => {
  const { id } = req.params;

  const tutorial = await prisma.tutorial.findUnique({
    where: { id },
    include: {
      progress: {
        where: req.user ? { userId: req.user.id } : { userId: 'none' }
      },
      favorites: {
        where: req.user ? { userId: req.user.id } : { userId: 'none' }
      }
    }
  });

  if (!tutorial) {
    throw new NotFoundError('Tutorial not found');
  }

  const userProgress = tutorial.progress[0];
  const isFavorited = req.user ? tutorial.favorites.length > 0 : false;

  const transformedTutorial = {
    id: tutorial.id,
    title: tutorial.title,
    description: tutorial.description,
    videoUrl: tutorial.videoUrl,
    thumbnail: tutorial.thumbnail,
    duration: tutorial.duration,
    difficulty: tutorial.difficulty,
    category: tutorial.category,
    instructor: tutorial.instructor,
    instructorId: tutorial.instructorId,
    progress: userProgress ? userProgress.progress : 0,
    favorited: isFavorited,
    createdAt: tutorial.createdAt,
    updatedAt: tutorial.updatedAt
  };

  res.json({
    success: true,
    data: transformedTutorial
  });
});

// @desc    Update tutorial progress
// @route   PUT /api/tutorials/:id/progress
// @access  Private
const updateTutorialProgress = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const { progress, completed } = req.body;
  const userId = req.user.id;

  // Check if tutorial exists
  const tutorial = await prisma.tutorial.findUnique({
    where: { id }
  });

  if (!tutorial) {
    throw new NotFoundError('Tutorial not found');
  }

  // Validate progress
  if (progress < 0 || progress > 100) {
    throw new ValidationError('Progress must be between 0 and 100');
  }

  // Upsert progress
  const tutorialProgress = await prisma.tutorialProgress.upsert({
    where: {
      userId_tutorialId: {
        userId,
        tutorialId: id
      }
    },
    update: {
      progress: Math.min(progress, 100),
      completed: completed || progress >= 100
    },
    create: {
      userId,
      tutorialId: id,
      progress: Math.min(progress, 100),
      completed: completed || progress >= 100
    }
  });

  res.json({
    success: true,
    message: 'Progress updated successfully',
    data: {
      progress: tutorialProgress.progress,
      completed: tutorialProgress.completed
    }
  });
});

// @desc    Get user's tutorial progress
// @route   GET /api/tutorials/my-progress
// @access  Private
const getMyTutorialProgress = asyncHandler(async (req, res) => {
  const userId = req.user.id;

  const progress = await prisma.tutorialProgress.findMany({
    where: { userId },
    include: {
      tutorial: {
        select: {
          id: true,
          title: true,
          thumbnail: true,
          duration: true,
          difficulty: true,
          category: true
        }
      }
    },
    orderBy: { updatedAt: 'desc' }
  });

  const transformedProgress = progress.map(p => ({
    tutorialId: p.tutorialId,
    tutorial: p.tutorial,
    progress: p.progress,
    completed: p.completed,
    updatedAt: p.updatedAt
  }));

  res.json({
    success: true,
    data: transformedProgress
  });
});

// @desc    Get tutorial categories
// @route   GET /api/tutorials/categories
// @access  Public
const getTutorialCategories = asyncHandler(async (req, res) => {
  const categories = await prisma.tutorial.groupBy({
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

// @desc    Toggle tutorial favorite
// @route   POST /api/tutorials/:id/favorite
// @access  Private
const toggleTutorialFavorite = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const userId = req.user.id;

  // Check if tutorial exists
  const tutorial = await prisma.tutorial.findUnique({
    where: { id }
  });

  if (!tutorial) {
    throw new NotFoundError('Tutorial not found');
  }

  // Check if already favorited
  const existingFavorite = await prisma.tutorialFavorite.findUnique({
    where: {
      userId_tutorialId: {
        userId,
        tutorialId: id
      }
    }
  });

  if (existingFavorite) {
    // Remove favorite
    await prisma.tutorialFavorite.delete({
      where: { id: existingFavorite.id }
    });

    res.json({
      success: true,
      message: 'Removed from favorites',
      data: { favorited: false }
    });
  } else {
    // Add favorite
    await prisma.tutorialFavorite.create({
      data: {
        userId,
        tutorialId: id
      }
    });

    res.json({
      success: true,
      message: 'Added to favorites',
      data: { favorited: true }
    });
  }
});

// @desc    Get user's favorite tutorials
// @route   GET /api/tutorials/favorites
// @access  Private
const getFavoriteTutorials = asyncHandler(async (req, res) => {
  const userId = req.user.id;

  const favorites = await prisma.tutorialFavorite.findMany({
    where: { userId },
    include: {
      tutorial: {
        include: {
          progress: {
            where: { userId }
          }
        }
      }
    },
    orderBy: { createdAt: 'desc' }
  });

  const tutorials = favorites.map(fav => {
    const userProgress = fav.tutorial.progress[0];
    
    return {
      id: fav.tutorial.id,
      title: fav.tutorial.title,
      description: fav.tutorial.description,
      videoUrl: fav.tutorial.videoUrl,
      thumbnail: fav.tutorial.thumbnail,
      duration: fav.tutorial.duration,
      difficulty: fav.tutorial.difficulty,
      category: fav.tutorial.category,
      instructor: fav.tutorial.instructor,
      instructorId: fav.tutorial.instructorId,
      progress: userProgress ? userProgress.progress : 0,
      favorited: true,
      createdAt: fav.tutorial.createdAt,
      updatedAt: fav.tutorial.updatedAt
    };
  });

  res.json({
    success: true,
    data: tutorials
  });
});

module.exports = {
  getTutorials,
  getTutorial,
  updateTutorialProgress,
  getMyTutorialProgress,
  getTutorialCategories,
  toggleTutorialFavorite,
  getFavoriteTutorials
};
