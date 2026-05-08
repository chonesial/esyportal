import express from 'express';
import {
  createCheckoutSession,
  stripeWebhook,
  getPaymentHistory,
} from '../controllers/paymentController.js';
import { authMiddleware } from '../middleware/auth.js';

const router = express.Router();

// Public Webhook Route (Stripe sends requests here)
// Note: body is kept raw in index.js for this specific route for signature verification.
router.post('/webhook', express.raw({ type: 'application/json' }), stripeWebhook);

// Protected Routes
router.use(authMiddleware);
router.post('/create-checkout-session', createCheckoutSession);
router.get('/history', getPaymentHistory);

export default router;
