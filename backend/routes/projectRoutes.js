import express from 'express';
import {
  getProjects, getProject, createProject, updateProject, deleteProject,
} from '../controllers/projectController.js';
import { protect } from '../middleware/auth.js';
import { upload } from '../middleware/upload.js';

const router = express.Router();

router.get('/', getProjects);
router.get('/:id', getProject);
router.post('/', protect, upload.fields([{ name: 'cover', maxCount: 1 }, { name: 'gallery', maxCount: 10 }]), createProject);
router.put('/:id', protect, upload.fields([{ name: 'cover', maxCount: 1 }, { name: 'gallery', maxCount: 10 }]), updateProject);
router.delete('/:id', protect, deleteProject);

export default router;
