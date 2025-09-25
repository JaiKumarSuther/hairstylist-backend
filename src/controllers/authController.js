const prisma = require('../config/database');
const { generateToken, hashPassword, comparePassword } = require('../utils/auth');
const { asyncHandler, ValidationError, UnauthorizedError, ConflictError, NotFoundError } = require('../middleware/errorHandler');
const crypto = require('crypto');
const { sendPasswordResetEmail } = require('../utils/email');

// @desc    Register user
// @route   POST /api/auth/signup
// @access  Public
const signup = asyncHandler(async (req, res) => {
  const { name, email, phone, password } = req.body;

  // Validate that either email or phone is provided
  if (!email && !phone) {
    throw new ValidationError('Either email or phone number is required');
  }

  let existingUser = null;

  // Check if user already exists by email
  if (email) {
    existingUser = await prisma.user.findUnique({
      where: { email }
    });
  }

  // Check if user already exists by phone
  if (phone && !existingUser) {
    existingUser = await prisma.user.findUnique({
      where: { phone }
    });
  }

  if (existingUser) {
    const field = email ? 'email' : 'phone';
    throw new ConflictError(`User with this ${field} already exists`);
  }

  // Hash password
  const hashedPassword = await hashPassword(password);

  // Create user
  const user = await prisma.user.create({
    data: {
      name,
      email,
      phone,
      password: hashedPassword,
      isPremium: false,
      trialDaysLeft: 14
    },
    select: {
      id: true,
      name: true,
      email: true,
      avatar: true,
      bio: true,
      isPremium: true,
      trialDaysLeft: true,
      specialties: true,
      socialLinks: true,
      createdAt: true,
      updatedAt: true
    }
  });

  // Generate token
  const token = generateToken(user.id);

  res.status(201).json({
    success: true,
    message: 'User created successfully',
    data: {
      user,
      token
    }
  });
});

// @desc    Login user
// @route   POST /api/auth/login
// @access  Public
const login = asyncHandler(async (req, res) => {
  const { email, phone, password } = req.body;

  // Validate that either email or phone is provided
  if (!email && !phone) {
    throw new ValidationError('Either email or phone number is required');
  }

  // Find user by email or phone
  let user = null;
  if (email) {
    user = await prisma.user.findUnique({
      where: { email },
      select: {
        id: true,
        name: true,
        email: true,
        password: true,
        avatar: true,
        bio: true,
        isPremium: true,
        trialDaysLeft: true,
        specialties: true,
        socialLinks: true,
        createdAt: true,
        updatedAt: true
      }
    });
  } else if (phone) {
    user = await prisma.user.findUnique({
      where: { phone },
      select: {
        id: true,
        name: true,
        email: true,
        password: true,
        avatar: true,
        bio: true,
        isPremium: true,
        trialDaysLeft: true,
        specialties: true,
        socialLinks: true,
        createdAt: true,
        updatedAt: true
      }
    });
  }

  if (!user) {
    throw new UnauthorizedError('Invalid credentials');
  }

  // Check password
  const isPasswordValid = await comparePassword(password, user.password);

  if (!isPasswordValid) {
    throw new UnauthorizedError('Invalid credentials');
  }

  // Remove password from response
  delete user.password;

  // Generate token
  const token = generateToken(user.id);

  res.json({
    success: true,
    message: 'Login successful',
    data: {
      user,
      token
    }
  });
});

// @desc    Get current user
// @route   GET /api/auth/me
// @access  Private
const getMe = asyncHandler(async (req, res) => {
  const user = await prisma.user.findUnique({
    where: { id: req.user.id },
    select: {
      id: true,
      name: true,
      email: true,
      avatar: true,
      bio: true,
      isPremium: true,
      trialDaysLeft: true,
      specialties: true,
      socialLinks: true,
      createdAt: true,
      updatedAt: true
    }
  });

  if (!user) {
    throw new UnauthorizedError('User not found');
  }

  res.json({
    success: true,
    data: user
  });
});

// @desc    Update user profile
// @route   PUT /api/auth/profile
// @access  Private
const updateProfile = asyncHandler(async (req, res) => {
  const { name, bio, specialties, socialLinks } = req.body;

  const user = await prisma.user.update({
    where: { id: req.user.id },
    data: {
      ...(name && { name }),
      ...(bio !== undefined && { bio }),
      ...(specialties && { specialties }),
      ...(socialLinks && { socialLinks })
    },
    select: {
      id: true,
      name: true,
      email: true,
      avatar: true,
      bio: true,
      isPremium: true,
      trialDaysLeft: true,
      specialties: true,
      socialLinks: true,
      createdAt: true,
      updatedAt: true
    }
  });

  res.json({
    success: true,
    message: 'Profile updated successfully',
    data: user
  });
});

// @desc    Change password
// @route   PUT /api/auth/change-password
// @access  Private
const changePassword = asyncHandler(async (req, res) => {
  const { currentPassword, newPassword } = req.body;

  // Get user with password
  const user = await prisma.user.findUnique({
    where: { id: req.user.id },
    select: { password: true }
  });

  // Verify current password
  const isCurrentPasswordValid = await comparePassword(currentPassword, user.password);

  if (!isCurrentPasswordValid) {
    throw new UnauthorizedError('Current password is incorrect');
  }

  // Hash new password
  const hashedNewPassword = await hashPassword(newPassword);

  // Update password
  await prisma.user.update({
    where: { id: req.user.id },
    data: { password: hashedNewPassword }
  });

  res.json({
    success: true,
    message: 'Password changed successfully'
  });
});

// @desc    Delete account
// @route   DELETE /api/auth/account
// @access  Private
const deleteAccount = asyncHandler(async (req, res) => {
  const { password } = req.body;

  // Get user with password
  const user = await prisma.user.findUnique({
    where: { id: req.user.id },
    select: { password: true }
  });

  // Verify password
  const isPasswordValid = await comparePassword(password, user.password);

  if (!isPasswordValid) {
    throw new UnauthorizedError('Password is incorrect');
  }

  // Delete user (cascade will handle related records)
  await prisma.user.delete({
    where: { id: req.user.id }
  });

  res.json({
    success: true,
    message: 'Account deleted successfully'
  });
});

// @desc    Forgot password
// @route   POST /api/auth/forgot-password
// @access  Public
const forgotPassword = asyncHandler(async (req, res) => {
  const { email } = req.body;

  // Find user
  const user = await prisma.user.findUnique({
    where: { email }
  });

  if (!user) {
    // Don't reveal if user exists or not for security
    return res.json({
      success: true,
      message: 'If an account with that email exists, we have sent a password reset link.'
    });
  }

  // Generate reset token
  const resetToken = crypto.randomBytes(32).toString('hex');
  const resetExpires = new Date(Date.now() + 60 * 60 * 1000); // 1 hour

  // Save reset token to database
  await prisma.user.update({
    where: { id: user.id },
    data: {
      resetPasswordToken: resetToken,
      resetPasswordExpires: resetExpires
    }
  });

  // Send reset email
  try {
    await sendPasswordResetEmail(user.email, user.name, resetToken);
  } catch (error) {
    console.error('Failed to send password reset email:', error);
    // Don't fail the request if email fails
  }

  res.json({
    success: true,
    message: 'If an account with that email exists, we have sent a password reset link.'
  });
});

// @desc    Reset password
// @route   POST /api/auth/reset-password
// @access  Public
const resetPassword = asyncHandler(async (req, res) => {
  const { token, password, confirmPassword } = req.body;

  if (password !== confirmPassword) {
    throw new ValidationError('Passwords do not match');
  }

  if (password.length < 6) {
    throw new ValidationError('Password must be at least 6 characters long');
  }

  // Find user with valid reset token
  const user = await prisma.user.findFirst({
    where: {
      resetPasswordToken: token,
      resetPasswordExpires: {
        gt: new Date()
      }
    }
  });

  if (!user) {
    throw new ValidationError('Invalid or expired reset token');
  }

  // Hash new password
  const hashedPassword = await hashPassword(password);

  // Update password and clear reset token
  await prisma.user.update({
    where: { id: user.id },
    data: {
      password: hashedPassword,
      resetPasswordToken: null,
      resetPasswordExpires: null
    }
  });

  res.json({
    success: true,
    message: 'Password has been reset successfully'
  });
});

module.exports = {
  signup,
  login,
  getMe,
  updateProfile,
  changePassword,
  deleteAccount,
  forgotPassword,
  resetPassword
};
