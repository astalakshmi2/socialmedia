const jwt = require('jsonwebtoken');
const User = require('../models/User');
const { sendError } = require('../utils/responseUtils');

exports.protect = async (req, res, next) => {
  const authHeader = req.headers.authorization || '';
  const token = authHeader.startsWith('Bearer ') ? authHeader.split(' ')[1] : null;

  if (!token) {
    return sendError(res, 401, 'Authentication required');
  }

  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET || 'novaconnect_secret');
    const user = await User.findById(payload.id);
    if (!user) return sendError(res, 401, 'Invalid session');
    req.userId = user._id;
    next();
  } catch (error) {
    return sendError(res, 401, 'Invalid or expired token');
  }
};
