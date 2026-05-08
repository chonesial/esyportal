import mongoose from 'mongoose';

const paymentSchema = new mongoose.Schema(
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
    subscription: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Subscription',
    },
    type: {
      type: String,
      enum: ['subscription', 'tip', 'one-time-purchase', 'refund'],
      required: true,
    },
    amount: {
      type: Number,
      required: true,
    },
    currency: {
      type: String,
      default: 'usd',
    },
    stripePaymentIntentId: {
      type: String,
      required: true,
      unique: true,
    },
    stripeChargeId: String,
    status: {
      type: String,
      enum: ['pending', 'completed', 'failed', 'refunded', 'cancelled'],
      default: 'pending',
    },
    paymentMethod: {
      type: String,
      enum: ['credit_card', 'debit_card', 'paypal'],
    },
    description: String,
    failureReason: String,
    metadata: mongoose.Schema.Types.Mixed,
    platformFee: {
      type: Number,
      default: 0,
    },
    creatorEarnings: {
      type: Number,
      default: 0,
    },
    receiptUrl: String,
  },
  {
    timestamps: true,
  }
);

// Index for faster queries
paymentSchema.index({ subscriber: 1, creator: 1 });
paymentSchema.index({ creator: 1, status: 1, createdAt: -1 });
paymentSchema.index({ status: 1 });
paymentSchema.index({ createdAt: -1 });

export default mongoose.model('Payment', paymentSchema);
