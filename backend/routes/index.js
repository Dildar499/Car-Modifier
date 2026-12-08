import { Router } from 'express';
import authRoutes from './authRoutes.js';
import appointmentRoutes from './appointmentRoutes.js';
import serviceRoutes from './serviceRoutes.js';
import recommendationRoutes from './recommendationRoutes.js';
import offerRoutes from './offerRoutes.js';
import testimonialRoutes from './testimonialRoutes.js';
import galleryRoutes from './galleryRoutes.js';
import contactRoutes from './contactRoutes.js';
import adminRoutes from './adminRoutes.js';
import { ok } from '../utils/ApiResponse.js';

const router = Router();

router.get('/health', (_req, res) => {
  return ok(res, { message: 'APEX AUTOWORKS API is running', data: { status: 'ok' } });
});

router.use('/auth', authRoutes);
router.use('/appointments', appointmentRoutes);
router.use('/services', serviceRoutes);
router.use('/recommendations', recommendationRoutes);
router.use('/offers', offerRoutes);
router.use('/testimonials', testimonialRoutes);
router.use('/gallery', galleryRoutes);
router.use('/contact', contactRoutes);
router.use('/admin', adminRoutes);

export default router;
