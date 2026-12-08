import mongoose from 'mongoose';

const gallerySchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true, maxlength: 160 },
    description: { type: String, trim: true, maxlength: 1000, default: '' },
    carModel: { type: String, trim: true, maxlength: 120, default: '' },
    category: { type: String, required: true, enum: ['exterior', 'interior', 'performance', 'before-after'] },
    image: { type: String, trim: true, default: '' },
    imageAlt: { type: String, trim: true, maxlength: 200, default: '' },
    beforeImage: { type: String, trim: true, default: '' },
    beforeAlt: { type: String, trim: true, maxlength: 200, default: '' },
    afterImage: { type: String, trim: true, default: '' },
    afterAlt: { type: String, trim: true, maxlength: 200, default: '' },
    isFeatured: { type: Boolean, default: false },
  },
  { timestamps: true }
);

gallerySchema.pre('validate', function validateImages() {
  if (this.category === 'before-after') {
    if (!this.beforeImage || !this.afterImage) {
      this.invalidate('beforeImage', 'Before/after items require beforeImage and afterImage.');
    }
    if (!this.image) this.image = this.afterImage;
  } else if (!this.image) {
    this.invalidate('image', 'Image is required.');
  }
});

gallerySchema.index({ category: 1, carModel: 1, createdAt: -1 });

export const GalleryItem = mongoose.model('GalleryItem', gallerySchema);
