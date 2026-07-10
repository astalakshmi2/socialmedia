const Post = require('../models/Post');
const User = require('../models/User');
const { sendError, sendSuccess } = require('../utils/responseUtils');

exports.createPost = async (req, res, next) => {
  try {
    const { caption, media, hashtags, visibility = 'public' } = req.body;
    if (!caption && !media) return sendError(res, 400, 'Post must include text or media');
    const post = await Post.create({
      author: req.userId,
      caption,
      media,
      hashtags,
      visibility
    });
    await User.findByIdAndUpdate(req.userId, { $inc: { postsCount: 1, xp: 20 } });
    return sendSuccess(res, 201, { post });
  } catch (error) {
    next(error);
  }
};

exports.getFeed = async (req, res, next) => {
  try {
    const posts = await Post.find({ visibility: 'public' })
      .sort({ createdAt: -1 })
      .limit(24)
      .populate('author', 'name username avatar level badges');
    return sendSuccess(res, 200, { posts });
  } catch (error) {
    next(error);
  }
};

exports.getPost = async (req, res, next) => {
  try {
    const post = await Post.findById(req.params.id).populate('author', 'name username avatar');
    if (!post) return sendError(res, 404, 'Post not found');
    return sendSuccess(res, 200, { post });
  } catch (error) {
    next(error);
  }
};

exports.likePost = async (req, res, next) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) return sendError(res, 404, 'Post not found');
    const liked = post.likes.includes(req.userId);
    if (liked) {
      post.likes.pull(req.userId);
    } else {
      post.likes.push(req.userId);
    }
    await post.save();
    return sendSuccess(res, 200, { post });
  } catch (error) {
    next(error);
  }
};

exports.commentPost = async (req, res, next) => {
  try {
    const { message } = req.body;
    if (!message) return sendError(res, 400, 'Comment cannot be empty');
    const post = await Post.findById(req.params.id);
    if (!post) return sendError(res, 404, 'Post not found');
    post.comments.push({ user: req.userId, message });
    await post.save();
    return sendSuccess(res, 201, { post });
  } catch (error) {
    next(error);
  }
};

exports.deletePost = async (req, res, next) => {
  try {
    const post = await Post.findOneAndDelete({ _id: req.params.id, author: req.userId });
    if (!post) return sendError(res, 404, 'Post not found or not editable');
    await User.findByIdAndUpdate(req.userId, { $inc: { postsCount: -1 } });
    return sendSuccess(res, 200, { message: 'Post removed' });
  } catch (error) {
    next(error);
  }
};
