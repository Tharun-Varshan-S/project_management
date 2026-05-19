import { asyncHandler } from '../middleware/asyncHandler.js';
import { AppError } from '../utils/AppError.js';
import { addWorkspaceMember, createWorkspace, getWorkspaceById, listWorkspaceMembers, listWorkspacesForUser, sanitizeUser, getUserByEmail } from '../services/dataService.js';

export const listWorkspaces = asyncHandler(async (req, res) => {
  res.json({ workspaces: listWorkspacesForUser(req.user._id) });
});

export const createWorkspaceHandler = asyncHandler(async (req, res) => {
  const workspace = createWorkspace(req.body, req.user);
  res.status(201).json({ workspace });
});

export const getWorkspace = asyncHandler(async (req, res) => {
  const workspace = getWorkspaceById(req.params.id);
  if (!workspace) throw new AppError('Workspace not found', 404);
  res.json({ workspace, members: listWorkspaceMembers(workspace) });
});

export const inviteMember = asyncHandler(async (req, res) => {
  const { workspaceId, email, role = 'member' } = req.body;
  const workspace = getWorkspaceById(workspaceId);
  if (!workspace) throw new AppError('Workspace not found', 404);

  const invitedUser = await getUserByEmail(email);
  if (!invitedUser) {
    throw new AppError('No user found for that email', 404);
  }

  const updatedWorkspace = addWorkspaceMember(workspaceId, invitedUser, role);
  res.json({ workspace: updatedWorkspace, invitedUser: sanitizeUser(invitedUser) });
});
