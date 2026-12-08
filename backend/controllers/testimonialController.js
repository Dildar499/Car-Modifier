import { Testimonial } from '../models/Testimonial.js';
import { ApiError } from '../utils/ApiError.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { ok } from '../utils/ApiResponse.js';

function toPublicTestimonial(doc) {
  const t = doc.toObject ? doc.toObject() : doc;
  return {
    id: t._id,
    _id: t._id,
    name: t.customerName,
    customerName: t.customerName,
    image: t.customerImage,
    avatar: t.customerImage,
    customerImage: t.customerImage,
    quote: t.review,
    review: t.review,
    rating: t.rating,
    vehicle: t.carModel,
    carModel: t.carModel,
    location: t.location,
    isApproved: t.isApproved,
    createdAt: t.createdAt,
  };
}

export const getApprovedTestimonials = asyncHandler(async (_req, res) => {
  const testimonials = await Testimonial.find({ isApproved: true }).sort({ createdAt: -1 });
  return ok(res, { message: 'Testimonials fetched', data: { testimonials: testimonials.map(toPublicTestimonial) } });
});

export const createTestimonial = asyncHandler(async (req, res) => {
  const payload = {
    customerName: req.body.customerName || req.body.name,
    customerImage: req.body.customerImage || req.body.avatar || req.body.image || '',
    review: req.body.review || req.body.quote,
    rating: req.body.rating,
    carModel: req.body.carModel || req.body.vehicle || '',
    location: req.body.location || '',
    isApproved: false,
  };
  const testimonial = await Testimonial.create(payload);
  return ok(res, { statusCode: 201, message: 'Testimonial submitted for review', data: { testimonial: toPublicTestimonial(testimonial) } });
});

export const getAllTestimonialsAdmin = asyncHandler(async (_req, res) => {
  const testimonials = await Testimonial.find().sort({ createdAt: -1 });
  return ok(res, { message: 'Testimonials fetched', data: { testimonials: testimonials.map(toPublicTestimonial) } });
});

export const approveTestimonial = asyncHandler(async (req, res) => {
  const testimonial = await Testimonial.findById(req.params.id);
  if (!testimonial) throw new ApiError(404, 'Testimonial not found');
  testimonial.isApproved = req.body.isApproved === undefined ? true : Boolean(req.body.isApproved);
  await testimonial.save();
  return ok(res, { message: `Testimonial ${testimonial.isApproved ? 'approved' : 'unapproved'}`, data: { testimonial: toPublicTestimonial(testimonial) } });
});

export const updateTestimonial = asyncHandler(async (req, res) => {
  const testimonial = await Testimonial.findById(req.params.id);
  if (!testimonial) throw new ApiError(404, 'Testimonial not found');
  const map = {
    customerName: req.body.customerName ?? req.body.name,
    customerImage: req.body.customerImage ?? req.body.avatar ?? req.body.image,
    review: req.body.review ?? req.body.quote,
    rating: req.body.rating,
    carModel: req.body.carModel ?? req.body.vehicle,
    location: req.body.location,
    isApproved: req.body.isApproved,
  };
  for (const [k, v] of Object.entries(map)) if (v !== undefined) testimonial[k] = v;
  await testimonial.save();
  return ok(res, { message: 'Testimonial updated', data: { testimonial: toPublicTestimonial(testimonial) } });
});

export const deleteTestimonial = asyncHandler(async (req, res) => {
  const testimonial = await Testimonial.findById(req.params.id);
  if (!testimonial) throw new ApiError(404, 'Testimonial not found');
  await testimonial.deleteOne();
  return ok(res, { message: 'Testimonial deleted', data: null });
});
