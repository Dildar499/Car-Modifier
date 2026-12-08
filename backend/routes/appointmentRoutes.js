import { Router } from 'express';
import {
  createAppointment,
  getAvailability,
  getAppointments,
  getAppointmentById,
  updateAppointmentStatus,
  deleteAppointment,
} from '../controllers/appointmentController.js';
import {
  createAppointmentValidator,
  availabilityValidator,
  appointmentIdValidator,
  appointmentStatusValidator,
} from '../validators/appointmentValidators.js';
import { validate } from '../middleware/validate.js';
import { protect, adminOnly } from '../middleware/auth.js';
import { bookingLimiter } from '../middleware/rateLimiters.js';
import { normalizeAppointment } from '../middleware/normalizeAppointment.js';

const router = Router();

router.post('/', bookingLimiter, normalizeAppointment, createAppointmentValidator, validate, createAppointment);
router.get('/availability', availabilityValidator, validate, getAvailability);

router.get('/', protect, adminOnly, getAppointments);
router.get('/:id', protect, adminOnly, appointmentIdValidator, validate, getAppointmentById);
router.patch('/:id/status', protect, adminOnly, appointmentStatusValidator, validate, updateAppointmentStatus);
router.delete('/:id', protect, adminOnly, appointmentIdValidator, validate, deleteAppointment);

export default router;
