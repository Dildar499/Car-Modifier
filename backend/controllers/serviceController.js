import mongoose from 'mongoose';
import { Service, SERVICE_CATEGORIES } from '../models/Service.js';
import { ApiError } from '../utils/ApiError.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { ok } from '../utils/ApiResponse.js';
import { slugify } from '../utils/slugify.js';

function toPublicService(doc) {
  const s = doc.toObject ? doc.toObject() : doc;
  return {
    id: s.slug, // frontend uses /services/:id where id is slug-like
    _id: s._id,
    title: s.title,
    name: s.title, // frontend compatibility
    slug: s.slug,
    description: s.description,
    shortDescription: s.shortDescription,
    category: s.categoryKey,
    categoryKey: s.categoryKey,
    categoryLabel: s.category,
    image: s.image,
    imageAlt: s.imageAlt,
    startingPrice: s.startingPrice,
    price: s.startingPrice, // frontend compatibility
    priceMax: s.priceMax,
    estimatedDuration: s.estimatedDuration,
    duration: s.estimatedDuration, // frontend compatibility
    benefits: s.benefits || [],
    includes: s.includes || [],
    note: s.note || '',
    isActive: s.isActive,
  };
}

async function findByIdOrSlug(idOrSlug) {
  if (mongoose.isValidObjectId(idOrSlug)) {
    const byId = await Service.findById(idOrSlug);
    if (byId) return byId;
  }
  return Service.findOne({ slug: slugify(idOrSlug) });
}

export const getServices = asyncHandler(async (req, res) => {
  const { category, search } = req.query;
  const filter = { isActive: true };
  if (category && category !== 'all') filter.categoryKey = category;

  if (search) {
    const q = String(search).trim();
    filter.$or = [
      { title: { $regex: q, $options: 'i' } },
      { description: { $regex: q, $options: 'i' } },
      { shortDescription: { $regex: q, $options: 'i' } },
    ];
  }

  const services = await Service.find(filter).sort({ createdAt: 1 });
  return ok(res, {
    message: 'Services fetched',
    data: { services: services.map(toPublicService), categories: SERVICE_CATEGORIES },
  });
});

export const getServiceById = asyncHandler(async (req, res) => {
  const service = await findByIdOrSlug(req.params.id);
  if (!service || !service.isActive) throw new ApiError(404, 'Service not found');
  return ok(res, { message: 'Service fetched', data: { service: toPublicService(service) } });
});

export const getServicesByCategory = asyncHandler(async (req, res) => {
  const { category } = req.params;
  const valid = SERVICE_CATEGORIES.some((c) => c.key === category);
  if (!valid) throw new ApiError(400, 'Invalid service category');

  const services = await Service.find({ categoryKey: category, isActive: true }).sort({ createdAt: 1 });
  return ok(res, { message: 'Services fetched', data: { services: services.map(toPublicService) } });
});

function normalizeServicePayload(body) {
  const payload = { ...body };
  const categoryKey = payload.categoryKey || (SERVICE_CATEGORIES.some((c) => c.key === payload.category) ? payload.category : undefined);
  if (categoryKey) {
    payload.categoryKey = categoryKey;
    payload.category = SERVICE_CATEGORIES.find((c) => c.key === categoryKey)?.label || payload.category || categoryKey;
  }
  if (payload.price !== undefined && payload.startingPrice === undefined) payload.startingPrice = payload.price;
  if (payload.startingPrice !== undefined && payload.price === undefined) payload.price = payload.startingPrice;
  if (payload.duration !== undefined && payload.estimatedDuration === undefined) payload.estimatedDuration = payload.duration;
  if (payload.estimatedDuration !== undefined && payload.duration === undefined) payload.duration = payload.estimatedDuration;
  if (!payload.slug && payload.title) payload.slug = slugify(payload.title);
  return payload;
}

export const createService = asyncHandler(async (req, res) => {
  const payload = normalizeServicePayload(req.body);
  const service = await Service.create(payload);
  return ok(res, { statusCode: 201, message: 'Service created', data: { service: toPublicService(service) } });
});

export const updateService = asyncHandler(async (req, res) => {
  const service = await Service.findById(req.params.id);
  if (!service) throw new ApiError(404, 'Service not found');

  const payload = normalizeServicePayload(req.body);
  if (payload.title && !payload.slug) payload.slug = slugify(payload.title);

  Object.assign(service, payload);
  await service.save();
  return ok(res, { message: 'Service updated', data: { service: toPublicService(service) } });
});

export const deleteService = asyncHandler(async (req, res) => {
  const service = await Service.findById(req.params.id);
  if (!service) throw new ApiError(404, 'Service not found');
  await service.deleteOne();
  return ok(res, { message: 'Service deleted', data: null });
});

export const getAllServicesAdmin = asyncHandler(async (_req, res) => {
  const services = await Service.find().sort({ createdAt: -1 });
  return ok(res, { message: 'Services fetched', data: { services: services.map(toPublicService) } });
});
