import express from 'express';
import {
  getBlocks, createBlock, updateBlock, deleteBlock, reorderBlocks, toggleBlockVisibility,
} from '../controllers/blockController.js';
import { protect } from '../middleware/auth.js';
import { upload } from '../middleware/upload.js';

const router = express.Router();

router.get('/', getBlocks);
router.post('/', protect, upload.any(), createBlock);
router.put('/reorder', protect, reorderBlocks);
router.put('/:id/toggle', protect, toggleBlockVisibility);
router.put('/:id', protect, upload.any(), updateBlock);
router.delete('/:id', protect, deleteBlock);

export default router;
