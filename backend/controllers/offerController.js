import mongoose from 'mongoose';
import { Offer } from '../models/Offer.js';
import { ApiError } from '../utils/ApiError.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { ok } from '../utils/ApiResponse.js';
import { slugify } from '../utils/slugify.js';

function toPublicOffer(doc) {
  const o = doc.toObject ? doc.toObject() : doc;
  return {
    id: o.slug,
    _id: o._id,
    title: o.title,
    slug: o.slug,
    description: o.description,
    eventName: o.eventName,
    event: o.eventName,
    discountPercentage: o.discountPercentage,
    discount: o.discountPercentage,
    image: o.image,
    imageAlt: o.imageAlt,
    badge: o.badge,
    eligibleServices: o.eligibleServices || [],
    eligible: o.eligibleServices || [],
    startDate: o.startDate,
    expiryDate: o.expiryDate,
    validFrom: o.startDate,
    validTo: o.expiryDate,
    termsAndConditions: o.termsAndConditions || [],
    terms: o.termsAndConditions || [],
    isFeatured: o.isFeatured,
    featured: o.isFeatured,
    isActive: o.isActive,
  };
}

async function findByIdOrSlug(idOrSlug) {
  if (mongoose.isValidObjectId(idOrSlug)) {
    const byId = await Offer.findById(idOrSlug);
    if (byId) return byId;
  }
  return Offer.findOne({ slug: slugify(idOrSlug) });
}

function getTodayRange() {
  const now = new Date();
  // Cover both local and UTC calendar-day interpretations to avoid timezone/date-only mismatches.
  const startLocal = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 0, 0, 0, 0);
  const endLocal = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 23, 59, 59, 999);
  const startUtc = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate(), 0, 0, 0, 0));
  const endUtc = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate(), 23, 59, 59, 999));
  return {
    start: new Date(Math.min(startLocal.getTime(), startUtc.getTime())),
    end: new Date(Math.max(endLocal.getTime(), endUtc.getTime())),
  };
}

function activeOfferFilter() {
  const { start, end } = getTodayRange();
  // Date-inclusive: active when date range overlaps "today" (local or UTC).
  return {
    isActive: true,
    startDate: { $lte: end },
    expiryDate: { $gte: start },
  };
}

function isOfferCurrentlyActive(offer) {
  const { start, end } = getTodayRange();
  if (!offer?.isActive || !offer.startDate || !offer.expiryDate) return false;
  const startDate = new Date(offer.startDate);
  const expiryDate = new Date(offer.expiryDate);
  return startDate <= end && expiryDate >= start;
}

function normalizeOfferDates(payload) {
  const next = { ...payload };
  // If admin sends date-only values (YYYY-MM-DD), normalize to inclusive UTC day bounds.
  if (typeof next.startDate === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(next.startDate)) {
    next.startDate = `${next.startDate}T00:00:00.000Z`;
  }
  if (typeof next.expiryDate === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(next.expiryDate)) {
    next.expiryDate = `${next.expiryDate}T23:59:59.999Z`;
  }
  return next;
}

export const getOffers = asyncHandler(async (_req, res) => {
  const offers = await Offer.find(activeOfferFilter()).sort({ isFeatured: -1, startDate: -1, createdAt: -1 });
  return ok(res, { message: 'Offers fetched', data: { offers: offers.map(toPublicOffer) } });
});

export const getActiveOffers = asyncHandler(async (_req, res) => {
  const offers = await Offer.find(activeOfferFilter()).sort({ isFeatured: -1, startDate: -1, createdAt: -1 });
  return ok(res, { message: 'Active offers fetched', data: { offers: offers.map(toPublicOffer) } });
});

export const getOfferById = asyncHandler(async (req, res) => {
  const offer = await findByIdOrSlug(req.params.id);
  if (!offer) throw new ApiError(404, 'Offer not found');
  // Public endpoint should not expose inactive/expired offers.
  if (!isOfferCurrentlyActive(offer)) throw new ApiError(404, 'Offer not found');
  return ok(res, { message: 'Offer fetched', data: { offer: toPublicOffer(offer) } });
});

export const createOffer = asyncHandler(async (req, res) => {
  const payload = normalizeOfferDates({ ...req.body });
  if (!payload.slug && payload.title) payload.slug = slugify(payload.title);
  const offer = await Offer.create(payload);
  return ok(res, { statusCode: 201, message: 'Offer created', data: { offer: toPublicOffer(offer) } });
});

export const updateOffer = asyncHandler(async (req, res) => {
  const offer = await Offer.findById(req.params.id);
  if (!offer) throw new ApiError(404, 'Offer not found');
  const payload = normalizeOfferDates({ ...req.body });
  if (payload.title && !payload.slug) payload.slug = slugify(payload.title);
  Object.assign(offer, payload);
  await offer.save();
  return ok(res, { message: 'Offer updated', data: { offer: toPublicOffer(offer) } });
});

export const deleteOffer = asyncHandler(async (req, res) => {
  const offer = await Offer.findById(req.params.id);
  if (!offer) throw new ApiError(404, 'Offer not found');
  await offer.deleteOne();
  return ok(res, { message: 'Offer deleted', data: null });
});

export const getAllOffersAdmin = asyncHandler(async (_req, res) => {
  const offers = await Offer.find().sort({ createdAt: -1 });
  return ok(res, { message: 'Offers fetched', data: { offers: offers.map(toPublicOffer) } });
});
