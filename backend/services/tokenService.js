import jwt from 'jsonwebtoken';

export const signToken = (payload) =>
  jwt.sign(payload, process.env.JWT_SECRET || 'flowsync-secret', {
    expiresIn: '7d'
  });
