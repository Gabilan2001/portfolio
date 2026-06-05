import express from 'express';
import {
  getMessages, createMessage, markAsRead, deleteMessage, getUnreadCount,
} from '../controllers/messageController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.get('/', protect, getMessages);
router.get('/unread', protect, getUnreadCount);
router.post('/', createMessage);
router.put('/:id/read', protect, markAsRead);
router.delete('/:id', protect, deleteMessage);

export default router;
