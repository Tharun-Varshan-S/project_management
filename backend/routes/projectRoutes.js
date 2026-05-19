import { Router } from 'express';
import { createProjectHandler, deleteProjectHandler, getProject, listWorkspaceProjects, updateProjectHandler } from '../controllers/projectController.js';
import { protect } from '../middleware/auth.js';
import { requireFields } from '../middleware/validate.js';

const router = Router();

router.get('/', protect, listWorkspaceProjects);
router.post('/', protect, requireFields(['title', 'workspaceId']), createProjectHandler);
router.get('/:id', protect, getProject);
router.put('/:id', protect, updateProjectHandler);
router.delete('/:id', protect, deleteProjectHandler);

export default router;
