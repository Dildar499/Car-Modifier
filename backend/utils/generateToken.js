import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';

export function generateToken(admin) {
  return jwt.sign(
    { sub: admin._id.toString(), role: admin.role, email: admin.email },
    env.jwtSecret,
    { expiresIn: env.jwtExpiresIn }
  );
}
