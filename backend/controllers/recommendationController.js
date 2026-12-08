import mongoose from 'mongoose';
import { Recommendation, RECOMMENDATION_CATEGORIES } from '../models/Recommendation.js';
import { ApiError } from '../utils/ApiError.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { ok } from '../utils/ApiResponse.js';
import { slugify } from '../utils/slugify.js';

const categoryMap = {
  budget: 'Budget Friendly',
  premium: 'Premium Upgrades',
  safety: 'Safety Improvements',
  tech: 'Modern Technology',
  exterior: 'Exterior Styling',
  interior: 'Interior Comfort',
};

function toPublicRecommendation(doc) {
  const r = doc.toObject ? doc.toObject() : doc;
  return {
    id: r.slug,
    _id: r._id,
    title: r.title,
    name: r.title,
    slug: r.slug,
    description: r.description,
    category: r.category,
    categoryKey: Object.keys(categoryMap).find((k) => categoryMap[k] === r.category) || r.category,
    tags: r.tags || [],
    image: r.image,
    imageAlt: r.imageAlt,
    estimatedBudget: r.estimatedBudget,
    price: r.estimatedBudget,
    priceMax: r.priceMax,
    installationTime: r.installationTime,
    installTime: r.installationTime,
    benefits: r.benefits || [],
    compatibleBrands: r.compatibleBrands || [],
    compatibleModels: r.compatibleModels || [],
    suitability: r.suitability,
    difficulty: r.difficulty,
    note: r.note,
    isFeatured: r.isFeatured,
    recommended: r.isFeatured,
    isActive: r.isActive,
  };
}

async function findByIdOrSlug(idOrSlug) {
  if (mongoose.isValidObjectId(idOrSlug)) {
    const byId = await Recommendation.findById(idOrSlug);
    if (byId) return byId;
  }
  return Recommendation.findOne({ slug: slugify(idOrSlug) });
}

export const getRecommendations = asyncHandler(async (req, res) => {
  const { category, search } = req.query;
  const filter = { isActive: true };
  if (category && category !== 'all') {
    filter.category = categoryMap[category] || category;
  }
  if (search) {
    const q = String(search).trim();
    filter.$or = [
      { title: { $regex: q, $options: 'i' } },
      { description: { $regex: q, $options: 'i' } },
      { benefits: { $elemMatch: { $regex: q, $options: 'i' } } },
    ];
  }
  const recommendations = await Recommendation.find(filter).sort({ isFeatured: -1, createdAt: 1 });
  return ok(res, { message: 'Recommendations fetched', data: { recommendations: recommendations.map(toPublicRecommendation), categories: RECOMMENDATION_CATEGORIES } });
});

export const getRecommendationById = asyncHandler(async (req, res) => {
  const recommendation = await findByIdOrSlug(req.params.id);
  if (!recommendation || !recommendation.isActive) throw new ApiError(404, 'Recommendation not found');
  return ok(res, { message: 'Recommendation fetched', data: { recommendation: toPublicRecommendation(recommendation) } });
});

export const getRecommendationsByCategory = asyncHandler(async (req, res) => {
  const raw = req.params.category;
  const category = categoryMap[raw] || raw;
  if (!RECOMMENDATION_CATEGORIES.includes(category)) throw new ApiError(400, 'Invalid recommendation category');
  const recommendations = await Recommendation.find({ category, isActive: true }).sort({ isFeatured: -1, createdAt: 1 });
  return ok(res, { message: 'Recommendations fetched', data: { recommendations: recommendations.map(toPublicRecommendation) } });
});

export const createRecommendation = asyncHandler(async (req, res) => {
  const payload = { ...req.body };
  if (!payload.slug && payload.title) payload.slug = slugify(payload.title);
  const recommendation = await Recommendation.create(payload);
  return ok(res, { statusCode: 201, message: 'Recommendation created', data: { recommendation: toPublicRecommendation(recommendation) } });
});

export const updateRecommendation = asyncHandler(async (req, res) => {
  const recommendation = await Recommendation.findById(req.params.id);
  if (!recommendation) throw new ApiError(404, 'Recommendation not found');
  const payload = { ...req.body };
  if (payload.title && !payload.slug) payload.slug = slugify(payload.title);
  Object.assign(recommendation, payload);
  await recommendation.save();
  return ok(res, { message: 'Recommendation updated', data: { recommendation: toPublicRecommendation(recommendation) } });
});

export const deleteRecommendation = asyncHandler(async (req, res) => {
  const recommendation = await Recommendation.findById(req.params.id);
  if (!recommendation) throw new ApiError(404, 'Recommendation not found');
  await recommendation.deleteOne();
  return ok(res, { message: 'Recommendation deleted', data: null });
});

export const getAllRecommendationsAdmin = asyncHandler(async (_req, res) => {
  const recommendations = await Recommendation.find().sort({ createdAt: -1 });
  return ok(res, { message: 'Recommendations fetched', data: { recommendations: recommendations.map(toPublicRecommendation) } });
});
