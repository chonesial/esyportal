import { asyncHandler, AppError } from '../utils/errorHandler.js';
import { generateTokens } from '../utils/tokenManager.js';
import User from '../models/User.js';
import logger from '../utils/logger.js';

// Register User
export const register = asyncHandler(async (req, res, next) => {
  const { username, email, password, firstName, lastName, role } = req.body;

  // Validation
  if (!username || !email || !password || !firstName || !lastName) {
    return next(new AppError('Please provide all required fields', 400));
  }

  if (password.length < 8) {
    return next(new AppError('Password must be at least 8 characters', 400));
  }

  // Check if user already exists
  const existingUser = await User.findOne({ $or: [{ email }, { username }] });
  if (existingUser) {
    return next(new AppError('User already exists with that email or username', 409));
  }

  // Create user
  const user = await User.create({
    username,
    email,
    password,
    firstName,
    lastName,
    role: role || 'subscriber',
  });

  // Generate tokens
  const { accessToken, refreshToken } = generateTokens(user._id);

  logger.info(`User registered: ${user._id}`);

  res.status(201).json({
    success: true,
    message: 'User registered successfully',
    data: {
      user: user.toJSON(),
      accessToken,
      refreshToken,
    },
  });
});

// Login User
export const login = asyncHandler(async (req, res, next) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return next(new AppError('Please provide email and password', 400));
  }

  // Find user and select password
  const user = await User.findOne({ email }).select('+password');
  if (!user) {
    return next(new AppError('Invalid email or password', 401));
  }

  // Check password
  const isPasswordValid = await user.comparePassword(password);
  if (!isPasswordValid) {
    return next(new AppError('Invalid email or password', 401));
  }

  // Update last login
  user.lastLogin = new Date();
  await user.save();

  // Generate tokens
  const { accessToken, refreshToken } = generateTokens(user._id);

  logger.info(`User logged in: ${user._id}`);

  res.status(200).json({
    success: true,
    message: 'Login successful',
    data: {
      user: user.toJSON(),
      accessToken,
      refreshToken,
    },
  });
});

// Refresh Token
export const refreshToken = asyncHandler(async (req, res, next) => {
  const { refreshToken: oldRefreshToken } = req.body;

  if (!oldRefreshToken) {
    return next(new AppError('Refresh token required', 401));
  }

  const user = req.user;
  const { accessToken, refreshToken: newRefreshToken } = generateTokens(user._id);

  res.status(200).json({
    success: true,
    message: 'Token refreshed successfully',
    data: {
      accessToken,
      refreshToken: newRefreshToken,
    },
  });
});

// Logout (handled on frontend, this is optional)
export const logout = asyncHandler(async (req, res, next) => {
  res.status(200).json({
    success: true,
    message: 'Logged out successfully',
  });
});

// Get Current User
export const getCurrentUser = asyncHandler(async (req, res, next) => {
  const user = await User.findById(req.user._id);
  if (!user) {
    return next(new AppError('User not found', 404));
  }

  res.status(200).json({
    success: true,
    data: {
      user: user.toJSON(),
    },
  });
});

export default {
  register,
  login,
  refreshToken,
  logout,
  getCurrentUser,
};
