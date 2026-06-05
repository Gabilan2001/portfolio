import express from 'express';
import { trackPageView, getDashboardStats } from '../controllers/analyticsController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.post('/track', trackPageView);
router.get('/dashboard', protect, getDashboardStats);

export default router;
