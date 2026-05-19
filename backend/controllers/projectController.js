import { asyncHandler } from '../middleware/asyncHandler.js';
import { AppError } from '../utils/AppError.js';
import { createProject, deleteProject, getBoardByProjectId, getProjectById, listProjectsByWorkspace, updateProject } from '../services/dataService.js';

export const createProjectHandler = asyncHandler(async (req, res) => {
  const project = createProject(req.body, req.user);
  res.status(201).json({ project, board: getBoardByProjectId(project._id) });
});

export const getProject = asyncHandler(async (req, res) => {
  const project = getProjectById(req.params.id);
  if (!project) throw new AppError('Project not found', 404);
  res.json({ project, board: getBoardByProjectId(project._id) });
});

export const updateProjectHandler = asyncHandler(async (req, res) => {
  const project = updateProject(req.params.id, req.body);
  if (!project) throw new AppError('Project not found', 404);
  res.json({ project });
});

export const deleteProjectHandler = asyncHandler(async (req, res) => {
  const deleted = deleteProject(req.params.id);
  if (!deleted) throw new AppError('Project not found', 404);
  res.json({ message: 'Project deleted successfully' });
});

export const listWorkspaceProjects = asyncHandler(async (req, res) => {
  const { workspaceId } = req.query;
  res.json({ projects: listProjectsByWorkspace(workspaceId) });
});
