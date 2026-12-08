import { Admin } from '../models/Admin.js';
import { ApiError } from '../utils/ApiError.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { generateToken } from '../utils/generateToken.js';
import { ok } from '../utils/ApiResponse.js';

export const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  const admin = await Admin.findOne({ email: email.toLowerCase() }).select('+password');
  if (!admin) throw new ApiError(401, 'Invalid email or password');

  const isMatch = await admin.comparePassword(password);
  if (!isMatch) throw new ApiError(401, 'Invalid email or password');

  const token = generateToken(admin);
  return ok(res, {
    message: 'Login successful',
    data: { token, admin: admin.toSafeJSON() },
  });
});

export const logout = asyncHandler(async (_req, res) => {
  // JWT auth is stateless; client should discard the token.
  return ok(res, { message: 'Logged out successfully', data: null });
});

export const me = asyncHandler(async (req, res) => {
  return ok(res, { message: 'Admin profile fetched', data: { admin: req.admin.toSafeJSON() } });
});
