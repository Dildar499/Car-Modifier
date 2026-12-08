import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';
import { ApiError } from '../utils/ApiError.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { Admin } from '../models/Admin.js';

export const protect = asyncHandler(async (req, _res, next) => {
  const header = req.headers.authorization || '';
  const token = header.startsWith('Bearer ') ? header.slice(7) : null;

  if (!token) throw new ApiError(401, 'Authentication required');

  const decoded = jwt.verify(token, env.jwtSecret);
  const admin = await Admin.findById(decoded.sub);
  if (!admin) throw new ApiError(401, 'Admin account not found or inactive');

  req.admin = admin;
  next();
});

export const adminOnly = (req, _res, next) => {
  if (!req.admin || req.admin.role !== 'admin') {
    return next(new ApiError(403, 'Admin access required'));
  }
  return next();
};
