import { asyncHandler } from '../middleware/asyncHandler.js';
import { AppError } from '../utils/AppError.js';
import { addComment, listComments, createNotification, getTaskById } from '../services/dataService.js';

export const postComment = asyncHandler(async (req, res) => {
  const { taskId, text } = req.body;
  const task = getTaskById(taskId);
  if (!task) throw new AppError('Task not found', 404);

  const comment = addComment(taskId, req.user, text);
  const taskRef = getTaskById(taskId);

  if (taskRef.assignedToUser?._id && taskRef.assignedToUser._id !== req.user._id) {
    createNotification({
      userId: taskRef.assignedToUser._id,
      message: `${req.user.name} commented on ${taskRef.title}`,
      type: 'comment'
    });
  }

  res.status(201).json({ comment });
});

export const getTaskComments = asyncHandler(async (req, res) => {
  res.json({ comments: listComments(req.params.taskId) });
});
