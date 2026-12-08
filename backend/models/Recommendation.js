import mongoose from 'mongoose';

export const RECOMMENDATION_CATEGORIES = [
  'Budget Friendly',
  'Premium Upgrades',
  'Safety Improvements',
  'Modern Technology',
  'Exterior Styling',
  'Interior Comfort',
];

const recommendationSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true, maxlength: 160 },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    description: { type: String, trim: true, maxlength: 2000, default: '' },
    category: { type: String, required: true, enum: RECOMMENDATION_CATEGORIES },
    tags: { type: [String], default: [] },
    image: { type: String, required: true, trim: true },
    imageAlt: { type: String, trim: true, maxlength: 200, default: '' },
    estimatedBudget: { type: Number, required: true, min: 0 },
    priceMax: { type: Number, min: 0, default: null },
    installationTime: { type: String, required: true, trim: true, maxlength: 80 },
    benefits: { type: [String], default: [] },
    compatibleBrands: { type: [String], default: [] },
    compatibleModels: { type: [String], default: [] },
    suitability: { type: String, trim: true, maxlength: 120, default: '' },
    difficulty: { type: String, trim: true, maxlength: 80, default: '' },
    note: { type: String, trim: true, maxlength: 500, default: '' },
    isFeatured: { type: Boolean, default: false },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

recommendationSchema.index({ category: 1, isActive: 1 });

export const Recommendation = mongoose.model('Recommendation', recommendationSchema);
