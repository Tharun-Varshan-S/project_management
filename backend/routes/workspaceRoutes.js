import { Router } from 'express';
import { createWorkspaceHandler, getWorkspace, inviteMember, listWorkspaces } from '../controllers/workspaceController.js';
import { protect } from '../middleware/auth.js';
import { allowRoles } from '../middleware/role.js';
import { requireFields } from '../middleware/validate.js';

const router = Router();

router.get('/', protect, listWorkspaces);
router.post('/', protect, requireFields(['name']), createWorkspaceHandler);
router.get('/:id', protect, getWorkspace);
router.post('/invite', protect, allowRoles('admin', 'manager'), requireFields(['workspaceId', 'email']), inviteMember);

export default router;
