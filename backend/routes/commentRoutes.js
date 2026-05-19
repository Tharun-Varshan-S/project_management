import { Router } from 'express';
import { getTaskComments, postComment } from '../controllers/commentController.js';
import { protect } from '../middleware/auth.js';
import { requireFields } from '../middleware/validate.js';

const router = Router();

router.get('/:taskId', protect, getTaskComments);
router.post('/', protect, requireFields(['taskId', 'text']), postComment);

export default router;
