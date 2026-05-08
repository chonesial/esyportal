import express from 'express';
import {
  createContent,
  getContents,
  getContentById,
  updateContent,
  deleteContent,
  addComment,
  likeContent,
} from '../controllers/contentController.js';
import { authMiddleware, authorizeRoles } from '../middleware/auth.js';

const router = express.Router();

// Apply auth middleware to all content routes
router.use(authMiddleware);

// Core CRUD routes
router
  .route('/')
  .get(getContents)
  .post(authorizeRoles('creator', 'admin'), createContent);

router
  .route('/:id')
  .get(getContentById)
  .put(authorizeRoles('creator', 'admin'), updateContent)
  .delete(authorizeRoles('creator', 'admin'), deleteContent);

// Interaction routes
router.post('/:id/comments', addComment);
router.post('/:id/like', likeContent);

export default router;
