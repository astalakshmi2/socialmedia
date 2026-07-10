const express = require('express');
const {
  getProfile,
  updateProfile,
  followUser,
  searchUsers,
  suggestedUsers
} = require('../controllers/userController');
const { protect } = require('../middleware/authMiddleware');
const router = express.Router();

router.use(protect);
router.get('/me', getProfile);
router.patch('/me', updateProfile);
router.post('/follow/:id', followUser);
router.get('/search', searchUsers);
router.get('/suggested', suggestedUsers);

module.exports = router;
