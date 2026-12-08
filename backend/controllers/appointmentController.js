import mongoose from 'mongoose';
import { Appointment, APPOINTMENT_STATUSES } from '../models/Appointment.js';
import { Service } from '../models/Service.js';
import { ApiError } from '../utils/ApiError.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { ok } from '../utils/ApiResponse.js';
import { APPOINTMENT_SLOTS } from '../utils/dateUtils.js';

const PUBLIC_APPOINTMENT_SELECT = 'customerName appointmentDate appointmentTime selectedService modificationCategory status createdAt';

function normalizeAppointmentPayload(body) {
  return {
    customerName: body.customerName?.trim(),
    email: body.email?.trim().toLowerCase(),
    phone: body.phone?.trim(),
    carBrand: body.carBrand?.trim(),
    carModel: body.carModel?.trim(),
    carYear: String(body.carYear ?? '').trim(),
    registrationNumber: body.registrationNumber?.trim() || '',
    // Accept frontend alias (serviceId) and spec field (selectedService)
    selectedService: (body.selectedService || body.serviceName || body.serviceId || '').trim(),
    selectedServiceId: mongoose.isValidObjectId(body.selectedServiceId) ? body.selectedServiceId : null,
    modificationCategory: body.modificationCategory || body.category,
    // Accept frontend aliases
    appointmentDate: body.appointmentDate || body.preferredDate,
    appointmentTime: body.appointmentTime || body.preferredTime,
    message: body.message?.trim() || '',
    estimatedBudget: body.estimatedBudget === '' || body.estimatedBudget === undefined ? null : Number(body.estimatedBudget),
    sourceOffer: body.sourceOffer?.trim() || body.offerTitle || '',
  };
}

async function resolveService(payload) {
  if (!payload.selectedService) return null;

  // Try ObjectId, then slug, then exact title.
  if (mongoose.isValidObjectId(payload.selectedService)) {
    const byId = await Service.findById(payload.selectedService);
    if (byId) return byId;
  }
  const bySlug = await Service.findOne({ slug: payload.selectedService.toLowerCase() });
  if (bySlug) return bySlug;

  const byTitle = await Service.findOne({ title: payload.selectedService });
  return byTitle;
}

export const createAppointment = asyncHandler(async (req, res) => {
  const payload = normalizeAppointmentPayload(req.body);

  const service = await resolveService(payload);
  if (service) {
    payload.selectedService = service.title;
    payload.selectedServiceId = service._id;
    if (!payload.modificationCategory) payload.modificationCategory = service.categoryKey;
  }

  if (!payload.selectedService) {
    throw new ApiError(400, 'Selected service is required');
  }

  // Conflict check: same date+time slot that is not cancelled.
  const conflict = await Appointment.findOne({
    appointmentDate: payload.appointmentDate,
    appointmentTime: payload.appointmentTime,
    status: { $ne: 'Cancelled' },
  }).select('_id');

  if (conflict) {
    throw new ApiError(409, 'This appointment slot is already booked. Please choose another date or time.');
  }

  const appointment = await Appointment.create(payload);

  return ok(res, {
    statusCode: 201,
    message: 'Appointment request submitted successfully. We will confirm your slot shortly.',
    data: {
      appointment: {
        id: appointment._id,
        reference: `APX-${appointment._id.toString().slice(-8).toUpperCase()}`,
        customerName: appointment.customerName,
        selectedService: appointment.selectedService,
        modificationCategory: appointment.modificationCategory,
        appointmentDate: appointment.appointmentDate,
        appointmentTime: appointment.appointmentTime,
        status: appointment.status,
        createdAt: appointment.createdAt,
      },
    },
  });
});

export const getAvailability = asyncHandler(async (req, res) => {
  const { date } = req.query;

  const booked = await Appointment.find({
    appointmentDate: date,
    status: { $ne: 'Cancelled' },
  }).select('appointmentTime status');

  const bookedSlots = booked.map((a) => a.appointmentTime);
  const slots = APPOINTMENT_SLOTS.map((time) => ({
    time,
    available: !bookedSlots.includes(time),
  }));

  return ok(res, {
    message: 'Availability fetched',
    data: { date, slots, availableCount: slots.filter((s) => s.available).length },
  });
});

export const getAppointments = asyncHandler(async (req, res) => {
  const { status, date, page = 1, limit = 20 } = req.query;
  const filter = {};
  if (status && APPOINTMENT_STATUSES.includes(status)) filter.status = status;
  if (date) filter.appointmentDate = date;

  const safeLimit = Math.min(Math.max(Number(limit) || 20, 1), 100);
  const safePage = Math.max(Number(page) || 1, 1);
  const skip = (safePage - 1) * safeLimit;

  const [items, total] = await Promise.all([
    Appointment.find(filter).sort({ appointmentDate: 1, appointmentTime: 1, createdAt: -1 }).skip(skip).limit(safeLimit),
    Appointment.countDocuments(filter),
  ]);

  return ok(res, {
    message: 'Appointments fetched',
    data: { appointments: items },
    meta: { total, page: safePage, limit: safeLimit, pages: Math.ceil(total / safeLimit) },
  });
});

export const getAppointmentById = asyncHandler(async (req, res) => {
  const appointment = await Appointment.findById(req.params.id);
  if (!appointment) throw new ApiError(404, 'Appointment not found');
  return ok(res, { message: 'Appointment fetched', data: { appointment } });
});

export const updateAppointmentStatus = asyncHandler(async (req, res) => {
  const { status } = req.body;
  const appointment = await Appointment.findById(req.params.id);
  if (!appointment) throw new ApiError(404, 'Appointment not found');

  // If confirming or moving to active status, make sure slot is still free.
  if (status !== 'Cancelled') {
    const conflict = await Appointment.findOne({
      _id: { $ne: appointment._id },
      appointmentDate: appointment.appointmentDate,
      appointmentTime: appointment.appointmentTime,
      status: { $ne: 'Cancelled' },
    }).select('_id');
    if (conflict) throw new ApiError(409, 'Another active appointment already occupies this slot.');
  }

  appointment.status = status;
  await appointment.save();

  return ok(res, { message: 'Appointment status updated', data: { appointment } });
});

export const deleteAppointment = asyncHandler(async (req, res) => {
  const appointment = await Appointment.findById(req.params.id);
  if (!appointment) throw new ApiError(404, 'Appointment not found');
  await appointment.deleteOne();
  return ok(res, { message: 'Appointment deleted', data: null });
});
