import jwt from 'jsonwebtoken';
import { AppError } from '../utils/AppError.js';
import { getUserById } from '../services/dataService.js';

export const protect = async (req, _res, next) => {
  const authHeader = req.headers.authorization;
  const token = authHeader && authHeader.startsWith('Bearer ') ? authHeader.slice(7) : null;

  if (!token) {
    return next(new AppError('Not authorized, token missing', 401));
  }

  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET || 'flowsync-secret');
    const user = await getUserById(payload.userId);

    if (!user) {
      return next(new AppError('User not found', 401));
    }

    req.user = user;
    next();
  } catch (error) {
    next(new AppError('Not authorized, token invalid', 401));
  }
};
