import { asyncHandler } from '../utils/asyncHandler.js';
import { ok } from '../utils/ApiResponse.js';
import { Appointment } from '../models/Appointment.js';
import { Service } from '../models/Service.js';
import { Recommendation } from '../models/Recommendation.js';
import { Offer } from '../models/Offer.js';
import { ContactMessage } from '../models/ContactMessage.js';
import { Testimonial } from '../models/Testimonial.js';
import { GalleryItem } from '../models/GalleryItem.js';

export const getDashboardStats = asyncHandler(async (_req, res) => {
  const now = new Date();
  const [
    totalAppointments,
    pendingAppointments,
    confirmedAppointments,
    completedAppointments,
    totalServices,
    totalRecommendations,
    activeOffers,
    contactInquiries,
    totalTestimonials,
    approvedTestimonials,
    totalGalleryItems,
  ] = await Promise.all([
    Appointment.countDocuments(),
    Appointment.countDocuments({ status: 'Pending' }),
    Appointment.countDocuments({ status: 'Confirmed' }),
    Appointment.countDocuments({ status: 'Completed' }),
    Service.countDocuments(),
    Recommendation.countDocuments(),
    Offer.countDocuments({ isActive: true, startDate: { $lte: now }, expiryDate: { $gte: now } }),
    ContactMessage.countDocuments(),
    Testimonial.countDocuments(),
    Testimonial.countDocuments({ isApproved: true }),
    GalleryItem.countDocuments(),
  ]);

  return ok(res, {
    message: 'Dashboard stats fetched',
    data: {
      stats: {
        totalAppointments,
        pendingAppointments,
        confirmedAppointments,
        completedAppointments,
        totalServices,
        totalRecommendations,
        activeOffers,
        contactInquiries,
        totalTestimonials,
        approvedTestimonials,
        totalGalleryItems,
      },
    },
  });
});
