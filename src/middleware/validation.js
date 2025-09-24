const { z } = require('zod');

// Common validation schemas
const emailSchema = z.string().email('Invalid email format');
const passwordSchema = z.string().min(6, 'Password must be at least 6 characters');
const nameSchema = z.string().min(2, 'Name must be at least 2 characters').max(50, 'Name too long');
const cuidSchema = z.string().cuid('Invalid ID format');

// Auth validation schemas
const loginSchema = z.object({
  email: emailSchema,
  password: passwordSchema
});

const signupSchema = z.object({
  name: nameSchema,
  email: emailSchema,
  password: passwordSchema,
  confirmPassword: passwordSchema
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ["confirmPassword"]
});

// User validation schemas
const updateUserSchema = z.object({
  name: nameSchema.optional(),
  bio: z.string().max(500, 'Bio too long').optional(),
  specialties: z.array(z.string()).optional(),
  socialLinks: z.object({
    instagram: z.string().url().optional().or(z.literal('')),
    twitter: z.string().url().optional().or(z.literal('')),
    website: z.string().url().optional().or(z.literal(''))
  }).optional()
});

// Workshop validation schemas
const workshopSchema = z.object({
  title: z.string().min(3, 'Title must be at least 3 characters').max(100, 'Title too long'),
  description: z.string().max(1000, 'Description too long').optional(),
  instructor: z.string().min(2, 'Instructor name required'),
  date: z.string().datetime('Invalid date format'),
  time: z.string().min(1, 'Time required'),
  image: z.string().url().optional(),
  category: z.string().min(1, 'Category required'),
  duration: z.number().int().positive('Duration must be positive').optional(),
  skillLevel: z.enum(['BEGINNER', 'INTERMEDIATE', 'ADVANCED']).optional(),
  materials: z.array(z.string()).optional(),
  maxParticipants: z.number().int().positive('Max participants must be positive').optional(),
  price: z.number().nonnegative('Price must be non-negative').optional(),
  isFree: z.boolean().optional()
});

const workshopFiltersSchema = z.object({
  category: z.string().optional(),
  skill_level: z.enum(['BEGINNER', 'INTERMEDIATE', 'ADVANCED', 'all']).optional(),
  date_range: z.enum(['upcoming', 'past', 'all']).optional(),
  search: z.string().optional(),
  page: z.string().regex(/^\d+$/).transform(Number).optional(),
  limit: z.string().regex(/^\d+$/).transform(Number).optional()
});

// Post validation schemas
const postSchema = z.object({
  content: z.string().min(1, 'Content required').max(2000, 'Content too long'),
  images: z.array(z.string().url()).max(10, 'Maximum 10 images allowed').optional(),
  category: z.string().optional()
});

const commentSchema = z.object({
  content: z.string().min(1, 'Content required').max(1000, 'Content too long'),
  parentId: z.string().cuid().optional()
});

// Tutorial validation schemas
const tutorialSchema = z.object({
  title: z.string().min(3, 'Title must be at least 3 characters').max(100, 'Title too long'),
  description: z.string().max(1000, 'Description too long'),
  videoUrl: z.string().url('Invalid video URL'),
  thumbnail: z.string().url('Invalid thumbnail URL'),
  duration: z.number().int().positive('Duration must be positive'),
  difficulty: z.enum(['BEGINNER', 'INTERMEDIATE', 'ADVANCED']),
  category: z.string().min(1, 'Category required'),
  instructor: z.string().min(2, 'Instructor name required')
});

// Hairstyle validation schemas
const hairstyleSchema = z.object({
  title: z.string().max(100, 'Title too long').optional(),
  image: z.string().url('Invalid image URL'),
  category: z.string().min(1, 'Category required'),
  difficulty: z.enum(['BEGINNER', 'INTERMEDIATE', 'ADVANCED']).optional(),
  duration: z.number().int().positive('Duration must be positive').optional(),
  instructions: z.array(z.string()).optional()
});

// Chat validation schemas
const messageSchema = z.object({
  content: z.string().min(1, 'Message required').max(2000, 'Message too long'),
  type: z.enum(['user', 'ai']).optional()
});

// Validation middleware factory
const validate = (schema) => {
  return (req, res, next) => {
    try {
      const validatedData = schema.parse(req.body);
      req.body = validatedData;
      next();
    } catch (error) {
      if (error instanceof z.ZodError) {
        const errors = error.errors.map(err => ({
          field: err.path.join('.'),
          message: err.message
        }));
        
        return res.status(400).json({
          success: false,
          message: 'Validation error',
          errors
        });
      }
      
      return res.status(400).json({
        success: false,
        message: 'Invalid request data'
      });
    }
  };
};

// Query validation middleware
const validateQuery = (schema) => {
  return (req, res, next) => {
    try {
      const validatedData = schema.parse(req.query);
      req.query = validatedData;
      next();
    } catch (error) {
      if (error instanceof z.ZodError) {
        const errors = error.errors.map(err => ({
          field: err.path.join('.'),
          message: err.message
        }));
        
        return res.status(400).json({
          success: false,
          message: 'Query validation error',
          errors
        });
      }
      
      return res.status(400).json({
        success: false,
        message: 'Invalid query parameters'
      });
    }
  };
};

module.exports = {
  // Schemas
  loginSchema,
  signupSchema,
  updateUserSchema,
  workshopSchema,
  workshopFiltersSchema,
  postSchema,
  commentSchema,
  tutorialSchema,
  hairstyleSchema,
  messageSchema,
  
  // Middleware
  validate,
  validateQuery,
  
  // Common schemas
  emailSchema,
  passwordSchema,
  nameSchema,
  cuidSchema
};
