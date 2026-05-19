import { Router } from 'express';
import { createBoardHandler, getBoard } from '../controllers/boardController.js';
import { protect } from '../middleware/auth.js';
import { requireFields } from '../middleware/validate.js';

const router = Router();

router.post('/', protect, requireFields(['projectId']), createBoardHandler);
router.get('/:id', protect, getBoard);

export default router;
