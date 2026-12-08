import { body, param, query } from 'express-validator';
import { APPOINTMENT_SLOTS, isPastDate, isValidISODate } from '../utils/dateUtils.js';
import { APPOINTMENT_STATUSES, MODIFICATION_CATEGORIES } from '../models/Appointment.js';

const phoneRegex = /^(\+?\d[\d\s\-()]{8,20})$/;

export const createAppointmentValidator = [
  body('customerName').trim().notEmpty().withMessage('Customer name is required').isLength({ min: 2, max: 120 }),
  body('email').trim().notEmpty().withMessage('Email is required').isEmail().withMessage('Valid email is required').normalizeEmail(),
  body('phone').trim().notEmpty().withMessage('Phone is required').matches(phoneRegex).withMessage('Valid phone number is required'),
  body('carBrand').trim().notEmpty().withMessage('Car brand is required').isLength({ max: 80 }),
  body('carModel').trim().notEmpty().withMessage('Car model is required').isLength({ max: 80 }),
  body('carYear').trim().notEmpty().withMessage('Car year is required').isLength({ max: 10 }),
  body('registrationNumber').optional({ values: 'falsy' }).trim().isLength({ max: 40 }),
  body('selectedService').trim().notEmpty().withMessage('Selected service is required').isLength({ max: 160 }),
  body('modificationCategory').trim().notEmpty().withMessage('Modification category is required').isIn(MODIFICATION_CATEGORIES).withMessage('Invalid modification category'),
  body('appointmentDate')
    .trim()
    .notEmpty().withMessage('Appointment date is required')
    .custom((value) => {
      if (!isValidISODate(value)) throw new Error('Appointment date must be YYYY-MM-DD');
      if (isPastDate(value)) throw new Error('Appointment date cannot be in the past');
      return true;
    }),
  body('appointmentTime').trim().notEmpty().withMessage('Appointment time is required').isIn(APPOINTMENT_SLOTS).withMessage('Invalid appointment time slot'),
  body('message').optional({ values: 'falsy' }).trim().isLength({ max: 600 }).withMessage('Message must be 600 characters or less'),
  body('estimatedBudget').optional({ values: 'falsy' }).isFloat({ min: 0 }).withMessage('Estimated budget must be a positive number').toFloat(),
  body('sourceOffer').optional({ values: 'falsy' }).trim().isLength({ max: 160 }),
];

export const appointmentIdValidator = [param('id').isMongoId().withMessage('Invalid appointment id')];

export const appointmentStatusValidator = [
  param('id').isMongoId().withMessage('Invalid appointment id'),
  body('status').trim().notEmpty().withMessage('Status is required').isIn(APPOINTMENT_STATUSES).withMessage('Invalid status'),
];

export const availabilityValidator = [
  query('date')
    .trim()
    .notEmpty().withMessage('date query parameter is required')
    .custom((value) => {
      if (!isValidISODate(value)) throw new Error('date must be YYYY-MM-DD');
      if (isPastDate(value)) throw new Error('date cannot be in the past');
      return true;
    }),
];
