import { asyncHandler } from '../middleware/asyncHandler.js';
import { AppError } from '../utils/AppError.js';
import { createNotification, createTask, deleteTask, getTaskById, listTasks, updateTask } from '../services/dataService.js';

export const createTaskHandler = asyncHandler(async (req, res) => {
  const task = createTask(req.body, req.user);
  if (task.assignedTo) {
    createNotification({
      userId: task.assignedTo,
      message: `You were assigned to ${task.title}`,
      type: 'assignment'
    });
  }

  res.status(201).json({ task });
});

export const updateTaskHandler = asyncHandler(async (req, res) => {
  const task = updateTask(req.params.id, req.body, req.user);
  if (!task) throw new AppError('Task not found', 404);
  res.json({ task });
});

export const deleteTaskHandler = asyncHandler(async (req, res) => {
  const deleted = deleteTask(req.params.id);
  if (!deleted) throw new AppError('Task not found', 404);
  res.json({ message: 'Task deleted successfully' });
});

export const listTaskHandler = asyncHandler(async (req, res) => {
  const filters = {
    workspaceId: req.query.workspaceId,
    projectId: req.query.projectId,
    boardId: req.query.boardId,
    status: req.query.status,
    priority: req.query.priority,
    assignedTo: req.query.assignedTo,
    query: req.query.query
  };

  res.json({ tasks: listTasks(filters) });
});

export const getTask = asyncHandler(async (req, res) => {
  const task = getTaskById(req.params.id);
  if (!task) throw new AppError('Task not found', 404);
  res.json({ task });
});

export const moveTaskHandler = asyncHandler(async (req, res) => {
  const task = updateTask(req.params.id, { status: req.body.status, columnId: req.body.status }, req.user);
  if (!task) throw new AppError('Task not found', 404);
  res.json({ task });
});
