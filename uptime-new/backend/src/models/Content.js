import mongoose from 'mongoose';

const contentSchema = new mongoose.Schema(
  {
    creator: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    title: {
      type: String,
      required: [true, 'Please provide a title'],
      trim: true,
      maxlength: 200,
    },
    description: {
      type: String,
      maxlength: 2000,
    },
    type: {
      type: String,
      enum: ['image', 'video'],
      required: true,
    },
    mediaUrl: {
      type: String,
      required: true, // S3 URL
    },
    thumbnailUrl: String, // For videos
    duration: Number, // In seconds, for videos
    size: Number, // File size in bytes
    mimeType: String,
    isWatermarked: {
      type: Boolean,
      default: true,
    },
    isEncrypted: {
      type: Boolean,
      default: true,
    },
    accessLevel: {
      type: String,
      enum: ['subscription', 'tiered', 'exclusive'],
      default: 'subscription',
    },
    tier: {
      type: String,
      enum: ['basic', 'premium', 'vip'],
    },
    tags: [String],
    category: {
      type: String,
      enum: [
        'fitness',
        'lifestyle',
        'music',
        'art',
        'education',
        'entertainment',
        'other',
      ],
    },
    likes: {
      type: Number,
      default: 0,
    },
    views: {
      type: Number,
      default: 0,
    },
    comments: [
      {
        user: mongoose.Schema.Types.ObjectId,
        text: String,
        createdAt: {
          type: Date,
          default: Date.now,
        },
      },
    ],
    isPublished: {
      type: Boolean,
      default: true,
    },
    isPinned: {
      type: Boolean,
      default: false,
    },
    downloadable: {
      type: Boolean,
      default: false,
    },
    expiresAt: Date, // For temporary/time-limited content
    analyticsData: {
      totalViews: { type: Number, default: 0 },
      uniqueViewers: { type: Number, default: 0 },
      engagement: { type: Number, default: 0 },
      avgWatchTime: { type: Number, default: 0 }, // in seconds
    },
  },
  {
    timestamps: true,
  }
);

// Index for faster queries
contentSchema.index({ creator: 1, createdAt: -1 });
contentSchema.index({ isPublished: 1, createdAt: -1 });
contentSchema.index({ category: 1 });
contentSchema.index({ tags: 1 });

export default mongoose.model('Content', contentSchema);
