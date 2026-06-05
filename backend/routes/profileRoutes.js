import express from 'express';
import { getProfile, updateProfile, uploadCV } from '../controllers/profileController.js';
import { protect } from '../middleware/auth.js';
import { upload } from '../middleware/upload.js';

const router = express.Router();

router.get('/', getProfile);
router.put('/', protect, upload.single('profilePhoto'), updateProfile);
router.post('/cv', protect, upload.single('cv'), uploadCV);

export default router;
