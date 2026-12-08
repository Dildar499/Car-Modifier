import mongoose from 'mongoose';
import { APPOINTMENT_SLOTS } from '../utils/dateUtils.js';

export const APPOINTMENT_STATUSES = ['Pending', 'Confirmed', 'In Progress', 'Completed', 'Cancelled'];
export const MODIFICATION_CATEGORIES = ['exterior', 'interior', 'performance', 'care'];

const appointmentSchema = new mongoose.Schema(
  {
    customerName: { type: String, required: true, trim: true, maxlength: 120 },
    email: { type: String, required: true, trim: true, lowercase: true, maxlength: 160 },
    phone: { type: String, required: true, trim: true, maxlength: 30 },
    carBrand: { type: String, required: true, trim: true, maxlength: 80 },
    carModel: { type: String, required: true, trim: true, maxlength: 80 },
    carYear: { type: String, required: true, trim: true, maxlength: 10 },
    registrationNumber: { type: String, trim: true, maxlength: 40, default: '' },
    selectedService: { type: String, required: true, trim: true, maxlength: 160 },
    selectedServiceId: { type: mongoose.Schema.Types.ObjectId, ref: 'Service', default: null },
    modificationCategory: { type: String, required: true, enum: MODIFICATION_CATEGORIES },
    appointmentDate: { type: String, required: true, match: /^\d{4}-\d{2}-\d{2}$/ },
    appointmentTime: { type: String, required: true, enum: APPOINTMENT_SLOTS },
    message: { type: String, trim: true, maxlength: 600, default: '' },
    estimatedBudget: { type: Number, min: 0, default: null },
    status: { type: String, enum: APPOINTMENT_STATUSES, default: 'Pending' },
    sourceOffer: { type: String, trim: true, maxlength: 160, default: '' },
  },
  { timestamps: true }
);

appointmentSchema.index({ appointmentDate: 1, appointmentTime: 1, status: 1 });
appointmentSchema.index({ createdAt: -1 });

export const Appointment = mongoose.model('Appointment', appointmentSchema);
