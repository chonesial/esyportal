import Subscription from '../models/Subscription.js';
import User from '../models/User.js';
import Stripe from 'stripe';
import { AppError } from '../utils/errorHandler.js';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || 'sk_test_dummy');

// @desc    Get active subscriptions for the logged in user
// @route   GET /api/subscriptions/my-subscriptions
// @access  Private
export const getUserSubscriptions = async (req, res, next) => {
  try {
    const subscriptions = await Subscription.find({ 
      subscriber: req.user._id,
      status: { $in: ['active', 'trialing', 'past_due'] }
    }).populate('creator', 'username profilePicture');

    res.status(200).json({
      success: true,
      data: subscriptions,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get subscribers for the logged in creator
// @route   GET /api/subscriptions/subscribers
// @access  Private (Creator only)
export const getCreatorSubscribers = async (req, res, next) => {
  try {
    if (req.user.role !== 'creator' && req.user.role !== 'admin') {
      return next(new AppError('Not authorized', 403));
    }

    const subscribers = await Subscription.find({ 
      creator: req.user._id,
      status: { $in: ['active', 'trialing'] }
    }).populate('subscriber', 'username profilePicture email');

    res.status(200).json({
      success: true,
      count: subscribers.length,
      data: subscribers,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Cancel an active subscription
// @route   POST /api/subscriptions/:id/cancel
// @access  Private
export const cancelSubscription = async (req, res, next) => {
  try {
    const subscription = await Subscription.findById(req.params.id);

    if (!subscription) {
      return next(new AppError('Subscription not found', 404));
    }

    // Ensure the user owns this subscription
    if (subscription.subscriber.toString() !== req.user._id.toString()) {
      return next(new AppError('Not authorized to cancel this subscription', 403));
    }

    if (subscription.status === 'cancelled') {
      return next(new AppError('Subscription is already cancelled', 400));
    }

    // Cancel in Stripe
    if (subscription.stripeSubscriptionId) {
      try {
        await stripe.subscriptions.cancel(subscription.stripeSubscriptionId);
      } catch (stripeErr) {
        return next(new AppError('Failed to cancel subscription in Stripe', 500));
      }
    }

    subscription.status = 'cancelled';
    subscription.cancelledAt = new Date();
    subscription.autoRenew = false;
    await subscription.save();

    res.status(200).json({
      success: true,
      data: subscription,
    });
  } catch (error) {
    next(error);
  }
};
