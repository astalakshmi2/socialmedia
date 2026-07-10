const User = require('../models/User');
const { sendError, sendSuccess } = require('../utils/responseUtils');

exports.getProfile = async (req, res, next) => {
  try {
    const user = await User.findById(req.userId).select('-password');
    if (!user) return sendError(res, 404, 'User not found');
    return sendSuccess(res, 200, { user });
  } catch (error) {
    next(error);
  }
};

exports.updateProfile = async (req, res, next) => {
  try {
    const updates = req.body;
    const user = await User.findByIdAndUpdate(req.userId, updates, { new: true }).select('-password');
    if (!user) return sendError(res, 404, 'User not found');
    return sendSuccess(res, 200, { user });
  } catch (error) {
    next(error);
  }
};

exports.followUser = async (req, res, next) => {
  try {
    const targetUser = await User.findById(req.params.id);
    const currentUser = await User.findById(req.userId);
    if (!targetUser || !currentUser) return sendError(res, 404, 'User not found');
    if (currentUser.following.includes(targetUser._id)) {
      currentUser.following.pull(targetUser._id);
      targetUser.followers.pull(currentUser._id);
      await currentUser.save();
      await targetUser.save();
      return sendSuccess(res, 200, { message: 'Unfollowed successfully' });
    }
    currentUser.following.push(targetUser._id);
    targetUser.followers.push(currentUser._id);
    await currentUser.save();
    await targetUser.save();
    return sendSuccess(res, 200, { message: 'Followed successfully' });
  } catch (error) {
    next(error);
  }
};

exports.searchUsers = async (req, res, next) => {
  try {
    const query = req.query.q || '';
    const users = await User.find({
      $or: [
        { username: new RegExp(query, 'i') },
        { name: new RegExp(query, 'i') }
      ]
    }).limit(10).select('name username bio avatar xp level');
    return sendSuccess(res, 200, { users });
  } catch (error) {
    next(error);
  }
};

exports.suggestedUsers = async (req, res, next) => {
  try {
    const users = await User.find({ _id: { $ne: req.userId } }).limit(6).select('name username avatar level badges');
    return sendSuccess(res, 200, { users });
  } catch (error) {
    next(error);
  }
};
