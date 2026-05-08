import express from 'express';
import { authMiddleware, refreshTokenMiddleware } from '../middleware/auth.js';
import { loginLimiter } from '../utils/rateLimiter.js';
import {
  register,
  login,
  refreshToken,
  logout,
  getCurrentUser,
} from '../controllers/authController.js';

const router = express.Router();

// Public routes
router.post('/register', register);
router.post('/login', loginLimiter, login);

// Protected routes
router.post('/refresh-token', refreshTokenMiddleware, refreshToken);
router.post('/logout', authMiddleware, logout);
router.get('/me', authMiddleware, getCurrentUser);

export default router;
