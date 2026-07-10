const express = require('express');
const { getRooms, getRoomMessages } = require('../controllers/chatController');
const { protect } = require('../middleware/authMiddleware');
const router = express.Router();

router.use(protect);
router.get('/rooms', getRooms);
router.get('/rooms/:roomId/messages', getRoomMessages);

module.exports = router;
