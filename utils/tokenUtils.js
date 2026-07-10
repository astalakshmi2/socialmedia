const jwt = require('jsonwebtoken');

exports.generateToken = (userId) => {
  return jwt.sign({ id: userId }, process.env.JWT_SECRET || 'novaconnect_secret', {
    expiresIn: '7d'
  });
};
