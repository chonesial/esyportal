import Content from '../models/Content.js';
import { AppError } from '../utils/errorHandler.js';

// @desc    Create new content
// @route   POST /api/content
// @access  Private (Creator/Admin)
export const createContent = async (req, res, next) => {
  try {
    const {
      title,
      description,
      type,
      mediaUrl,
      thumbnailUrl,
      duration,
      size,
      mimeType,
      isWatermarked,
      isEncrypted,
      accessLevel,
      tier,
      tags,
      category,
      isPublished,
      isPinned,
      downloadable,
      expiresAt,
    } = req.body;

    const content = await Content.create({
      creator: req.user._id,
      title,
      description,
      type,
      mediaUrl, // URL passed directly for now
      thumbnailUrl,
      duration,
      size,
      mimeType,
      isWatermarked,
      isEncrypted,
      accessLevel,
      tier,
      tags,
      category,
      isPublished,
      isPinned,
      downloadable,
      expiresAt,
    });

    res.status(201).json({
      success: true,
      data: content,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get all content (with filtering and pagination)
// @route   GET /api/content
// @access  Private
export const getContents = async (req, res, next) => {
  try {
    const { category, tags, creator, search, page = 1, limit = 10 } = req.query;
    
    let query = { isPublished: true };

    if (category) query.category = category;
    if (creator) query.creator = creator;
    if (tags) {
      const tagsArray = tags.split(',').map((tag) => tag.trim());
      query.tags = { $in: tagsArray };
    }
    if (search) {
      query.title = { $regex: search, $options: 'i' };
    }

    const skip = (parseInt(page, 10) - 1) * parseInt(limit, 10);

    const contents = await Content.find(query)
      .populate('creator', 'username profilePicture')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit, 10));

    const total = await Content.countDocuments(query);

    res.status(200).json({
      success: true,
      count: contents.length,
      total,
      page: parseInt(page, 10),
      pages: Math.ceil(total / parseInt(limit, 10)),
      data: contents,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single content by ID
// @route   GET /api/content/:id
// @access  Private
export const getContentById = async (req, res, next) => {
  try {
    const content = await Content.findById(req.params.id)
      .populate('creator', 'username profilePicture')
      .populate('comments.user', 'username profilePicture');

    if (!content) {
      return next(new AppError('Content not found', 404));
    }

    // Increment views and analytics
    content.views += 1;
    content.analyticsData.totalViews += 1;
    content.analyticsData.uniqueViewers += 1;
    await content.save();

    res.status(200).json({
      success: true,
      data: content,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update content
// @route   PUT /api/content/:id
// @access  Private (Creator)
export const updateContent = async (req, res, next) => {
  try {
    let content = await Content.findById(req.params.id);

    if (!content) {
      return next(new AppError('Content not found', 404));
    }

    // Check authorization
    if (content.creator.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return next(new AppError('Not authorized to update this content', 403));
    }

    content = await Content.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    res.status(200).json({
      success: true,
      data: content,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete content
// @route   DELETE /api/content/:id
// @access  Private (Creator)
export const deleteContent = async (req, res, next) => {
  try {
    const content = await Content.findById(req.params.id);

    if (!content) {
      return next(new AppError('Content not found', 404));
    }

    // Check authorization
    if (content.creator.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return next(new AppError('Not authorized to delete this content', 403));
    }

    await content.deleteOne();

    res.status(200).json({
      success: true,
      data: {}
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Add comment to content
// @route   POST /api/content/:id/comments
// @access  Private
export const addComment = async (req, res, next) => {
  try {
    const { text } = req.body;
    
    if (!text) {
      return next(new AppError('Please add a comment text', 400));
    }

    const content = await Content.findById(req.params.id);

    if (!content) {
      return next(new AppError('Content not found', 404));
    }

    const newComment = {
      user: req.user._id,
      text,
    };

    content.comments.push(newComment);
    content.analyticsData.engagement += 1;
    await content.save();

    res.status(201).json({
      success: true,
      data: content.comments,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Like content
// @route   POST /api/content/:id/like
// @access  Private
export const likeContent = async (req, res, next) => {
  try {
    const content = await Content.findById(req.params.id);

    if (!content) {
      return next(new AppError('Content not found', 404));
    }

    // Simplistic like increment (no check for duplicate likes from same user yet)
    content.likes += 1;
    content.analyticsData.engagement += 1;
    
    await content.save();

    res.status(200).json({
      success: true,
      data: { likes: content.likes },
    });
  } catch (error) {
    next(error);
  }
};
