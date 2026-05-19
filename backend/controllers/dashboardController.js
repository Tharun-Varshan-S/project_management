import { asyncHandler } from '../middleware/asyncHandler.js';
import { getDashboardForUser } from '../services/dataService.js';

export const getDashboard = asyncHandler(async (req, res) => {
  res.json(getDashboardForUser(req.user._id));
});
