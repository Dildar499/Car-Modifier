import { Router } from 'express';
import {
  getApprovedTestimonials,
  createTestimonial,
  getAllTestimonialsAdmin,
  approveTestimonial,
  updateTestimonial,
  deleteTestimonial,
} from '../controllers/testimonialController.js';
import { createTestimonialValidator, testimonialIdParam, updateTestimonialValidator, approveTestimonialValidator } from '../validators/testimonialValidators.js';
import { validate } from '../middleware/validate.js';
import { protect, adminOnly } from '../middleware/auth.js';
import { bookingLimiter } from '../middleware/rateLimiters.js';

const router = Router();

router.get('/', getApprovedTestimonials);
router.post('/', bookingLimiter, createTestimonialValidator, validate, createTestimonial);

router.get('/admin/all', protect, adminOnly, getAllTestimonialsAdmin);
router.patch('/:id/approve', protect, adminOnly, approveTestimonialValidator, validate, approveTestimonial);
router.put('/:id', protect, adminOnly, updateTestimonialValidator, validate, updateTestimonial);
router.delete('/:id', protect, adminOnly, testimonialIdParam, validate, deleteTestimonial);

export default router;
