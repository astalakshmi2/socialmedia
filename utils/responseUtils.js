exports.sendSuccess = (res, status, data) => {
  return res.status(status).json({ success: true, ...data });
};

exports.sendError = (res, status, message) => {
  return res.status(status).json({ success: false, message });
};
