const Notification = require('../models/Notification');
const { sendSuccess } = require('../utils/responseUtils');

exports.getNotifications = async (req, res, next) => {
  try {
    const notifications = await Notification.find({ recipient: req.userId })
      .sort({ createdAt: -1 })
      .limit(20);
    return sendSuccess(res, 200, { notifications });
  } catch (error) {
    next(error);
  }
};
