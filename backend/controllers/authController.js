import bcrypt from 'bcryptjs';
import { asyncHandler } from '../middleware/asyncHandler.js';
import { AppError } from '../utils/AppError.js';
import { createUser, getDashboardForUser, getUserByEmail, sanitizeUser, updateUser } from '../services/dataService.js';
import { signToken } from '../services/tokenService.js';

export const register = asyncHandler(async (req, res) => {
  const { name, email, password, avatar } = req.body;

  const existing = await getUserByEmail(email);
  if (existing) {
    throw new AppError('Email already exists', 400);
  }

  const passwordHash = await bcrypt.hash(password, 10);
  const user = createUser({ name, email, passwordHash, avatar, role: 'member' });
  const token = signToken({ userId: user._id });

  res.status(201).json({
    user,
    token,
    dashboard: getDashboardForUser(user._id)
  });
});

export const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  const user = await getUserByEmail(email);

  if (!user) {
    throw new AppError('Invalid credentials', 401);
  }

  const valid = await bcrypt.compare(password, user.passwordHash);
  if (!valid) {
    throw new AppError('Invalid credentials', 401);
  }

  const publicUser = sanitizeUser(user);
  const token = signToken({ userId: publicUser._id });

  res.json({
    user: publicUser,
    token,
    dashboard: getDashboardForUser(publicUser._id)
  });
});

export const profile = asyncHandler(async (req, res) => {
  res.json({
    user: sanitizeUser(req.user),
    dashboard: getDashboardForUser(req.user._id)
  });
});

export const updateProfile = asyncHandler(async (req, res) => {
  const patch = {};

  if (req.body.name) patch.name = req.body.name;
  if (req.body.avatar) patch.avatar = req.body.avatar;
  if (req.body.role) patch.role = req.body.role;
  if (req.body.password) patch.passwordHash = await bcrypt.hash(req.body.password, 10);

  const user = updateUser(req.user._id, patch);
  if (!user) {
    throw new AppError('User not found', 404);
  }

  res.json({ user, dashboard: getDashboardForUser(user._id) });
});
