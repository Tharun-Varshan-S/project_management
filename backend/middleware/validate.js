import { AppError } from '../utils/AppError.js';

export const requireFields = (fields) => (req, _res, next) => {
  const missing = fields.filter((field) => req.body[field] === undefined || req.body[field] === null || req.body[field] === '');

  if (missing.length) {
    return next(new AppError(`Missing required field(s): ${missing.join(', ')}`, 400));
  }

  next();
};
