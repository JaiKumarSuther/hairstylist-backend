const prisma = require('../config/database');
const { asyncHandler, NotFoundError, ValidationError } = require('../middleware/errorHandler');

// @desc    Get all workshops
// @route   GET /api/workshops
// @access  Public
const getWorkshops = asyncHandler(async (req, res) => {
  const {
    category,
    skill_level,
    date_range = 'upcoming',
    search,
    page = 1,
    limit = 10
  } = req.query;

  const skip = (page - 1) * limit;
  const take = parseInt(limit);

  // Build where clause
  const where = {};

  if (category && category !== 'all') {
    where.category = category;
  }

  if (skill_level && skill_level !== 'all') {
    where.skillLevel = skill_level;
  }

  if (search) {
    where.OR = [
      { title: { contains: search, mode: 'insensitive' } },
      { description: { contains: search, mode: 'insensitive' } },
      { instructor: { contains: search, mode: 'insensitive' } }
    ];
  }

  // Date filtering
  const now = new Date();
  if (date_range === 'upcoming') {
    where.date = { gte: now };
  } else if (date_range === 'past') {
    where.date = { lt: now };
  }

  // Get workshops with registrations count
  const workshops = await prisma.workshop.findMany({
    where,
    include: {
      registrations: {
        select: {
          id: true,
          userId: true
        }
      },
      _count: {
        select: {
          registrations: true
        }
      }
    },
    orderBy: { date: 'asc' },
    skip,
    take
  });

  // Get total count for pagination
  const total = await prisma.workshop.count({ where });

  // Transform workshops to include registration status for authenticated users
  const transformedWorkshops = workshops.map(workshop => {
    const isRegistered = req.user ? 
      workshop.registrations.some(reg => reg.userId === req.user.id) : false;

    return {
      id: workshop.id,
      title: workshop.title,
      description: workshop.description,
      instructor: workshop.instructor,
      instructorId: workshop.instructorId,
      date: workshop.date.toISOString(),
      time: workshop.time,
      image: workshop.image,
      category: workshop.category,
      duration: workshop.duration,
      skillLevel: workshop.skillLevel,
      materials: workshop.materials,
      maxParticipants: workshop.maxParticipants,
      currentParticipants: workshop._count.registrations,
      price: workshop.price,
      isFree: workshop.isFree,
      registered: isRegistered,
      createdAt: workshop.createdAt,
      updatedAt: workshop.updatedAt
    };
  });

  res.json({
    success: true,
    data: {
      workshops: transformedWorkshops,
      pagination: {
        page: parseInt(page),
        limit: take,
        total,
        totalPages: Math.ceil(total / take)
      }
    }
  });
});

// @desc    Get single workshop
// @route   GET /api/workshops/:id
// @access  Public
const getWorkshop = asyncHandler(async (req, res) => {
  const { id } = req.params;

  const workshop = await prisma.workshop.findUnique({
    where: { id },
    include: {
      registrations: {
        select: {
          id: true,
          userId: true
        }
      },
      _count: {
        select: {
          registrations: true
        }
      }
    }
  });

  if (!workshop) {
    throw new NotFoundError('Workshop not found');
  }

  const isRegistered = req.user ? 
    workshop.registrations.some(reg => reg.userId === req.user.id) : false;

  const transformedWorkshop = {
    id: workshop.id,
    title: workshop.title,
    description: workshop.description,
    instructor: workshop.instructor,
    instructorId: workshop.instructorId,
    date: workshop.date.toISOString(),
    time: workshop.time,
    image: workshop.image,
    category: workshop.category,
    duration: workshop.duration,
    skillLevel: workshop.skillLevel,
    materials: workshop.materials,
    maxParticipants: workshop.maxParticipants,
    currentParticipants: workshop._count.registrations,
    price: workshop.price,
    isFree: workshop.isFree,
    registered: isRegistered,
    createdAt: workshop.createdAt,
    updatedAt: workshop.updatedAt
  };

  res.json({
    success: true,
    data: transformedWorkshop
  });
});

// @desc    Register for workshop
// @route   POST /api/workshops/:id/register
// @access  Private
const registerForWorkshop = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const userId = req.user.id;

  // Check if workshop exists
  const workshop = await prisma.workshop.findUnique({
    where: { id },
    include: {
      _count: {
        select: {
          registrations: true
        }
      }
    }
  });

  if (!workshop) {
    throw new NotFoundError('Workshop not found');
  }

  // Check if already registered
  const existingRegistration = await prisma.workshopRegistration.findUnique({
    where: {
      userId_workshopId: {
        userId,
        workshopId: id
      }
    }
  });

  if (existingRegistration) {
    throw new ValidationError('Already registered for this workshop');
  }

  // Check if workshop is full
  if (workshop.maxParticipants && workshop._count.registrations >= workshop.maxParticipants) {
    throw new ValidationError('Workshop is full');
  }

  // Register for workshop
  await prisma.workshopRegistration.create({
    data: {
      userId,
      workshopId: id
    }
  });

  res.json({
    success: true,
    message: 'Successfully registered for workshop'
  });
});

// @desc    Unregister from workshop
// @route   DELETE /api/workshops/:id/unregister
// @access  Private
const unregisterFromWorkshop = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const userId = req.user.id;

  // Check if registration exists
  const registration = await prisma.workshopRegistration.findUnique({
    where: {
      userId_workshopId: {
        userId,
        workshopId: id
      }
    }
  });

  if (!registration) {
    throw new ValidationError('Not registered for this workshop');
  }

  // Remove registration
  await prisma.workshopRegistration.delete({
    where: {
      userId_workshopId: {
        userId,
        workshopId: id
      }
    }
  });

  res.json({
    success: true,
    message: 'Successfully unregistered from workshop'
  });
});

// @desc    Get user's registered workshops
// @route   GET /api/workshops/my-registrations
// @access  Private
const getMyRegistrations = asyncHandler(async (req, res) => {
  const userId = req.user.id;

  const registrations = await prisma.workshopRegistration.findMany({
    where: { userId },
    include: {
      workshop: {
        include: {
          _count: {
            select: {
              registrations: true
            }
          }
        }
      }
    },
    orderBy: {
      workshop: {
        date: 'asc'
      }
    }
  });

  const workshops = registrations.map(reg => ({
    id: reg.workshop.id,
    title: reg.workshop.title,
    description: reg.workshop.description,
    instructor: reg.workshop.instructor,
    instructorId: reg.workshop.instructorId,
    date: reg.workshop.date.toISOString(),
    time: reg.workshop.time,
    image: reg.workshop.image,
    category: reg.workshop.category,
    duration: reg.workshop.duration,
    skillLevel: reg.workshop.skillLevel,
    materials: reg.workshop.materials,
    maxParticipants: reg.workshop.maxParticipants,
    currentParticipants: reg.workshop._count.registrations,
    price: reg.workshop.price,
    isFree: reg.workshop.isFree,
    registered: true,
    createdAt: reg.workshop.createdAt,
    updatedAt: reg.workshop.updatedAt
  }));

  res.json({
    success: true,
    data: workshops
  });
});

module.exports = {
  getWorkshops,
  getWorkshop,
  registerForWorkshop,
  unregisterFromWorkshop,
  getMyRegistrations
};
