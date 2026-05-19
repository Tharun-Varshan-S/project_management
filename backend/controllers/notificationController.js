import { asyncHandler } from '../middleware/asyncHandler.js';
import { listNotifications, markNotificationsRead } from '../services/dataService.js';

export const getNotifications = asyncHandler(async (req, res) => {
  res.json({ notifications: listNotifications(req.user._id) });
});

export const readNotifications = asyncHandler(async (req, res) => {
  res.json({ notifications: markNotificationsRead(req.user._id) });
});
