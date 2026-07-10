const ChatRoom = require('../models/ChatRoom');
const Message = require('../models/Message');
const { sendSuccess } = require('../utils/responseUtils');

exports.getRooms = async (req, res, next) => {
  try {
    const rooms = await ChatRoom.find({ participants: req.userId })
      .sort({ updatedAt: -1 })
      .populate('participants', 'name username avatar online');
    return sendSuccess(res, 200, { rooms });
  } catch (error) {
    next(error);
  }
};

exports.getRoomMessages = async (req, res, next) => {
  try {
    const messages = await Message.find({ room: req.params.roomId })
      .sort({ createdAt: 1 })
      .populate('sender', 'name username avatar');
    return sendSuccess(res, 200, { messages });
  } catch (error) {
    next(error);
  }
};
