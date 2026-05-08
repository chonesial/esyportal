import Stripe from 'stripe';
import Payment from '../models/Payment.js';
import Subscription from '../models/Subscription.js';
import User from '../models/User.js';
import { AppError } from '../utils/errorHandler.js';
import logger from '../utils/logger.js';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || 'sk_test_dummy');
const PLATFORM_FEE_PERCENTAGE = 0.10; // 10% platform fee

// @desc    Create a Stripe Checkout Session
// @route   POST /api/payments/create-checkout-session
// @access  Private
export const createCheckoutSession = async (req, res, next) => {
  try {
    const { creatorId, amount, type, tier } = req.body; // type: 'subscription' or 'tip'

    const creator = await User.findById(creatorId);
    if (!creator) {
      return next(new AppError('Creator not found', 404));
    }

    let sessionData = {
      payment_method_types: ['card'],
      customer_email: req.user.email,
      client_reference_id: req.user._id.toString(),
      metadata: {
        subscriberId: req.user._id.toString(),
        creatorId: creator._id.toString(),
        type,
      },
      success_url: `${process.env.FRONTEND_URL || 'http://localhost:3000'}/payment/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${process.env.FRONTEND_URL || 'http://localhost:3000'}/payment/cancelled`,
    };

    if (type === 'subscription') {
      sessionData.mode = 'subscription';
      sessionData.metadata.tier = tier || 'basic';
      sessionData.line_items = [
        {
          price_data: {
            currency: 'usd',
            product_data: {
              name: `${creator.username} - ${tier || 'Basic'} Tier Subscription`,
            },
            unit_amount: amount * 100, // Amount in cents
            recurring: {
              interval: 'month',
            },
          },
          quantity: 1,
        },
      ];
    } else if (type === 'tip') {
      sessionData.mode = 'payment';
      sessionData.line_items = [
        {
          price_data: {
            currency: 'usd',
            product_data: {
              name: `Tip for ${creator.username}`,
            },
            unit_amount: amount * 100, // Amount in cents
          },
          quantity: 1,
        },
      ];
    } else {
      return next(new AppError('Invalid payment type', 400));
    }

    const session = await stripe.checkout.sessions.create(sessionData);

    res.status(200).json({
      success: true,
      data: {
        sessionId: session.id,
        url: session.url,
      },
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Handle Stripe Webhooks
// @route   POST /api/payments/webhook
// @access  Public
export const stripeWebhook = async (req, res) => {
  const sig = req.headers['stripe-signature'];
  const endpointSecret = process.env.STRIPE_WEBHOOK_SECRET || 'whsec_dummy';

  let event;

  try {
    event = stripe.webhooks.constructEvent(req.body, sig, endpointSecret);
  } catch (err) {
    logger.error(`Webhook signature verification failed: ${err.message}`);
    return res.status(400).send(`Webhook Error: ${err.message}`);
  }

  // Handle the event
  try {
    switch (event.type) {
      case 'checkout.session.completed': {
        const session = event.data.object;
        const { subscriberId, creatorId, type, tier } = session.metadata;

        const amountPaid = session.amount_total / 100;
        const platformFee = amountPaid * PLATFORM_FEE_PERCENTAGE;
        const creatorEarnings = amountPaid - platformFee;

        if (type === 'subscription') {
          // Create Subscription Record
          const subscription = await Subscription.create({
            subscriber: subscriberId,
            creator: creatorId,
            tier: tier,
            price: amountPaid,
            stripeSubscriptionId: session.subscription,
            startDate: new Date(),
            currentPeriodStart: new Date(),
            currentPeriodEnd: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // Approx 1 month
            totalPaid: amountPaid,
          });

          // Create Payment Record
          await Payment.create({
            subscriber: subscriberId,
            creator: creatorId,
            subscription: subscription._id,
            type: 'subscription',
            amount: amountPaid,
            stripePaymentIntentId: session.payment_intent || session.id,
            status: 'completed',
            platformFee,
            creatorEarnings,
          });

        } else if (type === 'tip') {
          // Create Payment Record for Tip
          await Payment.create({
            subscriber: subscriberId,
            creator: creatorId,
            type: 'tip',
            amount: amountPaid,
            stripePaymentIntentId: session.payment_intent || session.id,
            status: 'completed',
            platformFee,
            creatorEarnings,
          });
        }
        break;
      }

      case 'invoice.payment_succeeded': {
        const invoice = event.data.object;
        if (invoice.subscription) {
          const subscription = await Subscription.findOne({ stripeSubscriptionId: invoice.subscription });
          
          if (subscription) {
            const amountPaid = invoice.amount_paid / 100;
            const platformFee = amountPaid * PLATFORM_FEE_PERCENTAGE;
            const creatorEarnings = amountPaid - platformFee;

            subscription.totalPaid += amountPaid;
            subscription.currentPeriodEnd = new Date(invoice.lines.data[0].period.end * 1000);
            subscription.status = 'active';
            await subscription.save();

            await Payment.create({
              subscriber: subscription.subscriber,
              creator: subscription.creator,
              subscription: subscription._id,
              type: 'subscription',
              amount: amountPaid,
              stripePaymentIntentId: invoice.payment_intent || invoice.id,
              status: 'completed',
              platformFee,
              creatorEarnings,
            });
          }
        }
        break;
      }

      case 'customer.subscription.deleted': {
        const deletedSub = event.data.object;
        await Subscription.findOneAndUpdate(
          { stripeSubscriptionId: deletedSub.id },
          { status: 'cancelled', cancelledAt: new Date(), autoRenew: false }
        );
        break;
      }

      default:
        logger.info(`Unhandled event type ${event.type}`);
    }
  } catch (err) {
    logger.error(`Error processing webhook event: ${err.message}`);
    return res.status(500).json({ success: false });
  }

  res.json({ received: true });
};

// @desc    Get Payment History
// @route   GET /api/payments/history
// @access  Private
export const getPaymentHistory = async (req, res, next) => {
  try {
    let query = {};
    if (req.user.role === 'creator') {
      query.creator = req.user._id;
    } else {
      query.subscriber = req.user._id;
    }

    const payments = await Payment.find(query)
      .populate('creator', 'username')
      .populate('subscriber', 'username')
      .sort('-createdAt');

    res.status(200).json({
      success: true,
      data: payments,
    });
  } catch (error) {
    next(error);
  }
};
