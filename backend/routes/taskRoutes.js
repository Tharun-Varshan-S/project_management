import { Router } from 'express';
import { createTaskHandler, deleteTaskHandler, getTask, listTaskHandler, moveTaskHandler, updateTaskHandler } from '../controllers/taskController.js';
import { protect } from '../middleware/auth.js';
import { requireFields } from '../middleware/validate.js';

const router = Router();

router.get('/', protect, listTaskHandler);
router.post('/', protect, requireFields(['title', 'workspaceId', 'projectId', 'boardId']), createTaskHandler);
router.get('/:id', protect, getTask);
router.put('/:id', protect, updateTaskHandler);
router.patch('/:id/move', protect, moveTaskHandler);
router.delete('/:id', protect, deleteTaskHandler);

export default router;
