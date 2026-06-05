import express from 'express';
import {
  getSkills, getSkill, createSkill, updateSkill, deleteSkill, reorderSkills,
} from '../controllers/skillController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.get('/', getSkills);
router.get('/:id', getSkill);
router.post('/', protect, createSkill);
router.put('/reorder', protect, reorderSkills);
router.put('/:id', protect, updateSkill);
router.delete('/:id', protect, deleteSkill);

export default router;
