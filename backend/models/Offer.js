import mongoose from 'mongoose';

const offerSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true, maxlength: 160 },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    description: { type: String, required: true, trim: true, maxlength: 2000 },
    eventName: { type: String, required: true, trim: true, maxlength: 120 },
    discountPercentage: { type: Number, required: true, min: 0, max: 100 },
    image: { type: String, required: true, trim: true },
    imageAlt: { type: String, trim: true, maxlength: 200, default: '' },
    badge: { type: String, trim: true, maxlength: 60, default: '' },
    eligibleServices: { type: [String], default: [] },
    startDate: { type: Date, required: true },
    expiryDate: { type: Date, required: true },
    termsAndConditions: { type: [String], default: [] },
    isFeatured: { type: Boolean, default: false },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

offerSchema.pre('validate', function validateDates() {
  if (this.startDate && this.expiryDate && this.expiryDate < this.startDate) {
    this.invalidate('expiryDate', 'expiryDate must be on or after startDate.');
  }
});

offerSchema.index({ isActive: 1, startDate: 1, expiryDate: 1 });

export const Offer = mongoose.model('Offer', offerSchema);
