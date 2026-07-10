const Post = require('../models/Post');
const User = require('../models/User');
const { sendSuccess } = require('../utils/responseUtils');

exports.getDashboard = async (req, res, next) => {
  try {
    const user = await User.findById(req.userId);
    const followersGrowth = user.followers.length;
    const posts = await Post.find({ author: req.userId }).sort({ createdAt: -1 }).limit(6);
    const likes = posts.reduce((sum, post) => sum + post.likes.length, 0);
    const engagement = posts.length ? Math.round((likes / posts.length) * 100) : 0;
    return sendSuccess(res, 200, {
      metrics: {
        followersGrowth,
        likes,
        engagement,
        weeklyActivity: [12, 18, 22, 20, 26, 29, 34],
        topPosts: posts.map((post) => ({ id: post._id, caption: post.caption.slice(0, 48), likes: post.likes.length }))
      }
    });
  } catch (error) {
    next(error);
  }
};
