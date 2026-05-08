import mongoose from 'mongoose';

const subscriptionSchema = new mongoose.Schema(
  {
    subscriber: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    creator: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    tier: {
      type: String,
      enum: ['basic', 'premium', 'vip'],
      default: 'basic',
    },
    price: {
      type: Number,
      required: true,
    },
    currency: {
      type: String,
      default: 'usd',
    },
    stripeSubscriptionId: {
      type: String,
      required: true,
      unique: true,
    },
    status: {
      type: String,
      enum: ['active', 'paused', 'cancelled', 'past_due', 'trialing'],
      default: 'active',
    },
    startDate: {
      type: Date,
      required: true,
    },
    currentPeriodStart: Date,
    currentPeriodEnd: Date,
    cancelledAt: Date,
    cancellationReason: String,
    renewalDate: Date,
    autoRenew: {
      type: Boolean,
      default: true,
    },
    trialEndsAt: Date,
    paymentMethod: {
      type: String,
      enum: ['credit_card', 'debit_card', 'paypal'],
    },
    lastPaymentAt: Date,
    nextPaymentAt: Date,
    totalPaid: {
      type: Number,
      default: 0,
    },
    notificationSent: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

// Index for faster queries
subscriptionSchema.index({ subscriber: 1, creator: 1, status: 1 });
subscriptionSchema.index({ creator: 1, status: 1 });
subscriptionSchema.index({ status: 1, currentPeriodEnd: 1 }); // For renewal checks

export default mongoose.model('Subscription', subscriptionSchema);
