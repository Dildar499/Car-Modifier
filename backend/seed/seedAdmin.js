import dotenv from 'dotenv';
import mongoose from 'mongoose';
import { connectDB, disconnectDB } from '../config/db.js';
import { Admin } from '../models/Admin.js';

dotenv.config();

async function seedAdmin() {
  const name = process.env.ADMIN_NAME || 'APEX Admin';
  const email = (process.env.ADMIN_EMAIL || '').toLowerCase().trim();
  const password = process.env.ADMIN_PASSWORD || '';

  if (!email || !password) {
    throw new Error('ADMIN_EMAIL and ADMIN_PASSWORD are required in backend/.env');
  }
  if (password.length < 8) {
    throw new Error('ADMIN_PASSWORD must be at least 8 characters');
  }

  await connectDB();

  const existing = await Admin.findOne({ email }).select('+password');
  if (existing) {
    console.log(`Admin already exists: ${email}`);
    return;
  }

  await Admin.create({ name, email, password, role: 'admin' });
  console.log(`Admin created: ${email}`);
}

seedAdmin()
  .catch((error) => {
    console.error('Admin seed failed:', error.message);
    process.exitCode = 1;
  })
  .finally(async () => {
    await disconnectDB().catch(() => {});
    await mongoose.connection.close().catch(() => {});
  });
