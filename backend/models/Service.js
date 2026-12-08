import mongoose from 'mongoose';
import { slugify } from '../utils/slugify.js';

export const SERVICE_CATEGORIES = [
  { key: 'exterior', label: 'Exterior Modifications' },
  { key: 'interior', label: 'Interior Modifications' },
  { key: 'performance', label: 'Performance Upgrades' },
  { key: 'care', label: 'Car Care and Protection' },
];

const serviceSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true, maxlength: 160 },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    description: { type: String, required: true, trim: true, maxlength: 4000 },
    shortDescription: { type: String, trim: true, maxlength: 400, default: '' },
    category: { type: String, required: true, trim: true }, // display label
    categoryKey: { type: String, required: true, enum: SERVICE_CATEGORIES.map((c) => c.key) },
    image: { type: String, required: true, trim: true },
    imageAlt: { type: String, trim: true, maxlength: 200, default: '' },
    startingPrice: { type: Number, required: true, min: 0 },
    priceMax: { type: Number, min: 0, default: null },
    estimatedDuration: { type: String, required: true, trim: true, maxlength: 80 },
    benefits: { type: [String], default: [] },
    includes: { type: [String], default: [] },
    note: { type: String, trim: true, maxlength: 500, default: '' },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

serviceSchema.pre('validate', function setSlugAndCategory() {
  if (!this.slug && this.title) this.slug = slugify(this.title);
  if (this.slug) this.slug = slugify(this.slug);
  if (!this.category && this.categoryKey) {
    const found = SERVICE_CATEGORIES.find((c) => c.key === this.categoryKey);
    this.category = found?.label || this.categoryKey;
  }
});

serviceSchema.index({ categoryKey: 1, isActive: 1 });

export const Service = mongoose.model('Service', serviceSchema);
