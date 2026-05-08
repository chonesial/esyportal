import express from 'express';
import {
  getUserSubscriptions,
  getCreatorSubscribers,
  cancelSubscription,
} from '../controllers/subscriptionController.js';
import { authMiddleware, authorizeRoles } from '../middleware/auth.js';

const router = express.Router();

router.use(authMiddleware);

router.get('/my-subscriptions', getUserSubscriptions);
router.get('/subscribers', authorizeRoles('creator', 'admin'), getCreatorSubscribers);
router.post('/:id/cancel', cancelSubscription);

export default router;
