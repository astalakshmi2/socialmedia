const express = require('express');
const {
  createPost,
  getFeed,
  getPost,
  likePost,
  commentPost,
  deletePost
} = require('../controllers/postController');
const { protect } = require('../middleware/authMiddleware');
const router = express.Router();

router.use(protect);
router.post('/', createPost);
router.get('/feed', getFeed);
router.get('/:id', getPost);
router.post('/:id/like', likePost);
router.post('/:id/comment', commentPost);
router.delete('/:id', deletePost);

module.exports = router;
