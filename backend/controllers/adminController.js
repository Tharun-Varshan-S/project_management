import { asyncHandler } from '../middleware/asyncHandler.js';
import { AppError } from '../utils/AppError.js';
import { getWorkspaceById, updateUser } from '../services/dataService.js';

export const updateMemberRole = asyncHandler(async (req, res) => {
  const { userId, role } = req.body;
  const user = updateUser(userId, { role });
  if (!user) throw new AppError('User not found', 404);
  res.json({ user });
});

export const workspaceMembersOverview = asyncHandler(async (req, res) => {
  const { workspaceId } = req.query;
  const workspace = getWorkspaceById(workspaceId);
  if (!workspace) throw new AppError('Workspace not found', 404);
  res.json({ workspace });
});
