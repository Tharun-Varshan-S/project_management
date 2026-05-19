import { asyncHandler } from '../middleware/asyncHandler.js';
import { AppError } from '../utils/AppError.js';
import { getBoardById, getBoardByProjectId } from '../services/dataService.js';

export const createBoardHandler = asyncHandler(async (req, res) => {
  const board = getBoardByProjectId(req.body.projectId);
  res.status(201).json({ board });
});

export const getBoard = asyncHandler(async (req, res) => {
  const board = getBoardById(req.params.id);
  if (!board) throw new AppError('Board not found', 404);
  res.json({ board });
});
