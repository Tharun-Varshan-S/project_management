import { Router } from 'express';
import { updateMemberRole, workspaceMembersOverview } from '../controllers/adminController.js';
import { protect } from '../middleware/auth.js';
import { allowRoles } from '../middleware/role.js';
import { requireFields } from '../middleware/validate.js';

const router = Router();

router.put('/role', protect, allowRoles('admin'), requireFields(['userId', 'role']), updateMemberRole);
router.get('/workspace', protect, allowRoles('admin', 'manager'), workspaceMembersOverview);

export default router;
