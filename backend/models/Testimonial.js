import mongoose from 'mongoose';

const testimonialSchema = new mongoose.Schema(
  {
    customerName: { type: String, required: true, trim: true, maxlength: 120 },
    customerImage: { type: String, trim: true, default: '' },
    review: { type: String, required: true, trim: true, maxlength: 2000 },
    rating: { type: Number, required: true, min: 1, max: 5 },
    carModel: { type: String, trim: true, maxlength: 120, default: '' },
    location: { type: String, trim: true, maxlength: 120, default: '' },
    isApproved: { type: Boolean, default: false },
  },
  { timestamps: true }
);

testimonialSchema.index({ isApproved: 1, createdAt: -1 });

export const Testimonial = mongoose.model('Testimonial', testimonialSchema);
