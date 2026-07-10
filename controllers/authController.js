const bcrypt = require('bcryptjs');
const validator = require('validator');
const User = require('../models/User');
const { generateToken } = require('../utils/tokenUtils');
const { sendError, sendSuccess } = require('../utils/responseUtils');

exports.register = async (req, res, next) => {
  try {
    const { name, email, username, password } = req.body;
    if (!name || !email || !username || !password) {
      return sendError(res, 400, 'Please complete all required fields');
    }
    if (!validator.isEmail(email)) {
      return sendError(res, 400, 'Please use a valid email address');
    }
    const existing = await User.findOne({ $or: [{ email }, { username }] });
    if (existing) {
      return sendError(res, 409, 'Email or username already in use');
    }
    const hashed = await bcrypt.hash(password, 12);
    const user = await User.create({ name, email, username, password: hashed });
    const token = generateToken(user._id);
    return sendSuccess(res, 201, { user, token });
  } catch (error) {
    next(error);
  }
};

exports.login = async (req, res, next) => {
  try {
    const { emailOrUsername, password } = req.body;
    if (!emailOrUsername || !password) {
      return sendError(res, 400, 'Email or username and password are required');
    }
    const user = await User.findOne({
      $or: [{ email: emailOrUsername }, { username: emailOrUsername }]
    }).select('+password');
    if (!user) {
      return sendError(res, 401, 'Incorrect credentials');
    }
    const matched = await bcrypt.compare(password, user.password);
    if (!matched) {
      return sendError(res, 401, 'Incorrect credentials');
    }
    const token = generateToken(user._id);
    user.password = undefined;
    return sendSuccess(res, 200, { user, token });
  } catch (error) {
    next(error);
  }
};

exports.forgotPassword = async (req, res, next) => {
  try {
    const { email } = req.body;
    if (!validator.isEmail(email)) {
      return sendError(res, 400, 'Please provide a valid email');
    }
    const user = await User.findOne({ email });
    if (!user) {
      return sendError(res, 404, 'No account found with that email');
    }
    return sendSuccess(res, 200, {
      message: 'Password reset link has been sent to your email (demo mode).'
    });
  } catch (error) {
    next(error);
  }
};
