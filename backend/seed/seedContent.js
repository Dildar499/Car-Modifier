import dotenv from 'dotenv';
import mongoose from 'mongoose';
import { connectDB, disconnectDB } from '../config/db.js';
import { Service } from '../models/Service.js';
import { Recommendation } from '../models/Recommendation.js';
import { Offer } from '../models/Offer.js';
import { Testimonial } from '../models/Testimonial.js';
import { GalleryItem } from '../models/GalleryItem.js';
import { slugify } from '../utils/slugify.js';

dotenv.config();

const services = [
  { title: 'Custom Body Kit', slug: 'custom-body-kit', shortDescription: 'Aggressive, aerodynamic body kits fitted with precision for a bold road presence.', description: "Transform your vehicle's stance with a professionally fitted body kit. We source and install premium front lips, side skirts, rear diffusers, and wide-body components with factory-level fitment and finish. Popular for Honda Civic, Corolla, and Swift owners looking for a sporty everyday look.", category: 'Exterior Modifications', categoryKey: 'exterior', image: '/images/cars/civic-red-modified.jpg', imageAlt: 'Modified Honda Civic with custom body kit styling', startingPrice: 85000, priceMax: 250000, estimatedDuration: '2 - 4 days', benefits: ['Enhanced road presence', 'Improved aerodynamics', 'Precision fitment', 'Paint-matched finish'], includes: ['Front lip / bumper kit', 'Side skirts', 'Rear diffuser or lip', 'Professional fitting and alignment', 'Paint matching (as required)'], note: 'Final price depends on vehicle model, kit brand, and paint requirements.', isActive: true },
  { title: 'Alloy Wheel Upgrade', slug: 'alloy-wheels', shortDescription: 'Premium alloy wheels that elevate style, handling, and overall stance.', description: 'Choose from a curated range of alloy wheel designs and sizes. We handle fitment, balancing, and alignment so your car looks sharp and drives right. A popular upgrade for Toyota Yaris, Corolla, and Honda City.', category: 'Exterior Modifications', categoryKey: 'exterior', image: '/images/cars/alloy-wheel.jpg', imageAlt: 'Close-up of a sporty alloy wheel', startingPrice: 120000, priceMax: 450000, estimatedDuration: 'Same day', benefits: ['Sportier appearance', 'Better handling feel', 'Reduced unsprung weight options', 'Wide design selection'], includes: ['Wheel selection guidance', 'Fitment and balancing', 'Alignment check', 'Lug nuts and finishing'], note: 'Price varies by size, brand, and tyre package.', isActive: true },
  { title: 'Premium Paint & Wrap', slug: 'paint-wrap', shortDescription: 'Custom paint finishes and vinyl wraps for a unique, head-turning identity.', description: 'From gloss and matte wraps to custom paint accents, we deliver clean finishes with careful surface preparation and detail work. Ideal for Suzuki Swift, Alto, and Cultus owners who want a personal look without a full repaint.', category: 'Exterior Modifications', categoryKey: 'exterior', image: '/images/cars/swift-red.jpg', imageAlt: 'Red Suzuki Swift with a clean custom finish', startingPrice: 65000, priceMax: 350000, estimatedDuration: '2 - 5 days', benefits: ['Unique personal style', 'Paint protection (wrap)', 'Reversible options', 'Premium finish quality'], includes: ['Surface preparation', 'Wrap or paint application', 'Edge finishing', 'Aftercare guidance'], note: 'Wrap pricing depends on coverage (partial/full) and material.', isActive: true },
  { title: 'Interior Customization', slug: 'interior-customization', shortDescription: 'Bespoke interiors crafted for comfort, luxury, and a premium driving feel.', description: 'Refresh your cabin with premium seat covers, steering upgrades, ambient lighting, and trim enhancements tailored to your taste. A practical comfort upgrade for daily-use cars like Suzuki Cultus and Toyota Corolla.', category: 'Interior Modifications', categoryKey: 'interior', image: '/images/cars/interior-dark.jpg', imageAlt: 'Premium customized car interior', startingPrice: 45000, priceMax: 300000, estimatedDuration: '1 - 3 days', benefits: ['Premium comfort', 'Personalized look', 'Better cabin feel', 'Quality materials'], includes: ['Consultation and material selection', 'Seat/trim work', 'Detail finishing', 'Clean handover'], note: 'Material choice (leatherette, fabric, stitching) affects final cost.', isActive: true },
  { title: 'Infotainment & Audio', slug: 'infotainment-audio', shortDescription: 'Modern touchscreens, cameras, and sound systems for a smarter drive.', description: 'Upgrade to Android head units, reverse cameras, speakers, and amplifiers with neat wiring and OEM-like integration. Great for Honda City and Suzuki Alto drivers who want modern convenience.', category: 'Interior Modifications', categoryKey: 'interior', image: '/images/cars/infotainment-2.jpg', imageAlt: 'Car dashboard with modern infotainment screen', startingPrice: 25000, priceMax: 180000, estimatedDuration: 'Same day - 1 day', benefits: ['Modern connectivity', 'Better sound quality', 'Safer reversing', 'Clean installation'], includes: ['Unit/speaker installation', 'Wiring and integration', 'Camera setup (if selected)', 'Demo and testing'], note: 'Compatibility check required for steering controls and vehicle model.', isActive: true },
  { title: 'Performance Exhaust', slug: 'performance-exhaust', shortDescription: 'Precision exhaust systems for a deeper note and improved flow.', description: 'Upgrade your exhaust for a refined sporty sound and improved exhaust flow. We focus on quality fitment and sensible setups for daily-driven cars. Common choice for Honda Civic and other sporty sedans.', category: 'Performance Upgrades', categoryKey: 'performance', image: '/images/cars/exhaust.jpg', imageAlt: 'Performance exhaust pipe on a sporty car', startingPrice: 35000, priceMax: 150000, estimatedDuration: 'Same day', benefits: ['Sportier sound', 'Improved flow', 'Quality fitment', 'Durable materials'], includes: ['System selection', 'Professional installation', 'Leak and fitment check', 'Sound check'], note: 'Sound levels and options vary by vehicle and local regulations.', isActive: true },
  { title: 'Suspension & Handling', slug: 'suspension-handling', shortDescription: 'Lowering kits and suspension upgrades for confident handling and stance.', description: 'Improve ride control and stance with quality suspension components, installed and tested for safe daily driving. A practical upgrade for Toyota Corolla and Honda Civic owners.', category: 'Performance Upgrades', categoryKey: 'performance', image: '/images/cars/corolla-white-beach.jpg', imageAlt: 'Toyota Corolla with a clean stance on the road', startingPrice: 55000, priceMax: 220000, estimatedDuration: '1 - 2 days', benefits: ['Improved stability', 'Better stance', 'Confident cornering', 'Quality components'], includes: ['Inspection and recommendation', 'Component installation', 'Alignment', 'Road test'], note: 'We recommend setups that balance comfort and performance.', isActive: true },
  { title: 'Ceramic Coating', slug: 'ceramic-coating', shortDescription: 'Long-lasting paint protection with a deep, glossy showroom finish.', description: 'Protect your paint with professional ceramic coating. We prep the surface properly and apply coating for durable gloss and easier maintenance. Works beautifully on white cars like Toyota Corolla and Honda City.', category: 'Car Care and Protection', categoryKey: 'care', image: '/images/cars/detailing-red.jpg', imageAlt: 'Car receiving professional exterior detailing', startingPrice: 25000, priceMax: 85000, estimatedDuration: '1 - 2 days', benefits: ['UV and dirt resistance', 'Deep gloss', 'Easier washing', 'Long-lasting protection'], includes: ['Wash and decontamination', 'Paint prep', 'Coating application', 'Curing guidance'], note: 'Paint correction may be recommended for best results.', isActive: true },
  { title: 'Detailing & Restoration', slug: 'detailing-restoration', shortDescription: 'Deep interior and exterior detailing that restores a like-new feel.', description: 'A complete detailing service covering interior deep clean, exterior polish, and trim restoration to bring back the fresh look. Great for reviving daily drivers like Suzuki Mehran and Alto.', category: 'Car Care and Protection', categoryKey: 'care', image: '/images/cars/detailing-process.jpg', imageAlt: 'Professional car detailing in progress', startingPrice: 8000, priceMax: 45000, estimatedDuration: 'Same day', benefits: ['Fresh interior feel', 'Restored shine', 'Attention to detail', 'Great for resale prep'], includes: ['Interior deep clean', 'Exterior wash and polish', 'Trim and tyre dressing', 'Final inspection'], note: 'Packages available: basic, premium, and full restoration.', isActive: true },
];

const recommendations = [
  { title: 'LED Headlight Upgrade', slug: 'led-headlights', description: 'Upgrade to bright LED headlights for safer night driving and a modern look.', category: 'Modern Technology', tags: ['tech', 'safety', 'exterior'], image: '/images/cars/led-headlight.jpg', imageAlt: 'LED headlight upgrade on a car', benefits: ['Brighter night visibility', 'Modern premium look', 'Lower power consumption', 'Longer lifespan'], estimatedBudget: 15000, priceMax: 45000, installationTime: '2 - 4 hours', suitability: 'Most vehicles', difficulty: 'Easy', note: 'Choose road-legal beam patterns and confirm bulb housing compatibility.', isFeatured: true, isActive: true },
  { title: 'Reverse Camera System', slug: 'reverse-camera', description: 'Add a reverse camera for safer parking and easier maneuvering in tight spaces.', category: 'Safety Improvements', tags: ['safety', 'tech'], image: '/images/cars/honda-suv.jpg', imageAlt: 'Honda SUV suitable for reverse camera safety upgrade', benefits: ['Safer parking', 'Reduced blind spots', 'Helps in tight spaces', 'Pairs with infotainment'], estimatedBudget: 8000, priceMax: 25000, installationTime: '2 - 3 hours', suitability: 'Most vehicles', difficulty: 'Easy', note: 'Can integrate with factory or aftermarket screens.', isFeatured: true, isActive: true },
  { title: 'Alloy Wheel Upgrade', slug: 'alloy-wheels-rec', description: 'Improve your car stance and style with quality alloy wheels.', category: 'Exterior Styling', tags: ['exterior', 'premium'], image: '/images/cars/alloy-wheel.jpg', imageAlt: 'Alloy wheel close-up', benefits: ['Instant style boost', 'Better road presence', 'Wide design choices', 'Can improve handling feel'], estimatedBudget: 120000, priceMax: 450000, installationTime: 'Same day', suitability: 'Sedans, hatchbacks, SUVs', difficulty: 'Medium', note: 'Confirm bolt pattern, offset, and tyre size before purchase.', isFeatured: true, isActive: true },
  { title: 'Ambient Interior Lighting', slug: 'ambient-lighting', description: 'Give your cabin a premium night-time feel with ambient LED lighting.', category: 'Interior Comfort', tags: ['interior', 'tech', 'budget'], image: '/images/cars/interior-ambient.jpg', imageAlt: 'Car interior ambient lighting', benefits: ['Premium cabin mood', 'Customizable colors', 'Low power usage', 'Modern feel'], estimatedBudget: 6000, priceMax: 25000, installationTime: '3 - 6 hours', suitability: 'Most vehicles', difficulty: 'Easy', note: 'Go for subtle placement for a factory-like finish.', isFeatured: false, isActive: true },
  { title: 'Ceramic Paint Protection', slug: 'ceramic-coating-rec', description: 'Protect paint from UV, dirt, and dullness with ceramic coating.', category: 'Premium Upgrades', tags: ['premium', 'care'], image: '/images/cars/detailing-red.jpg', imageAlt: 'Car detailing and paint protection', benefits: ['Long-lasting gloss', 'UV protection', 'Easier washing', 'Preserves resale value'], estimatedBudget: 25000, priceMax: 85000, installationTime: '1 - 2 days', suitability: 'New and used cars', difficulty: 'Medium', note: 'Best applied after proper paint correction and prep.', isFeatured: false, isActive: true },
  { title: 'Window Tint (Legal Shade)', slug: 'window-tint', description: 'A practical upgrade for comfort, privacy, and heat reduction.', category: 'Budget Friendly', tags: ['budget', 'interior', 'safety'], image: '/images/cars/honda-city-modified-pakistan.jpg', imageAlt: 'Honda City with practical comfort upgrade potential', benefits: ['Heat reduction', 'Added privacy', 'Interior protection', 'Glare reduction'], estimatedBudget: 8000, priceMax: 25000, installationTime: '2 - 4 hours', suitability: 'All vehicles', difficulty: 'Easy', note: 'Use legal shades and quality film to avoid visibility issues.', isFeatured: false, isActive: true },
  { title: 'Android Infotainment Screen', slug: 'android-infotainment', description: 'Modern touchscreen with maps, Bluetooth, and reverse camera support.', category: 'Modern Technology', tags: ['tech', 'interior'], image: '/images/cars/infotainment-2.jpg', imageAlt: 'Android infotainment screen', benefits: ['Navigation and maps', 'Bluetooth connectivity', 'Rear camera support', 'Better media experience'], estimatedBudget: 25000, priceMax: 120000, installationTime: '3 - 5 hours', suitability: 'Most vehicles', difficulty: 'Medium', note: 'Check fascia fitment and steering control compatibility.', isFeatured: true, isActive: true },
  { title: 'Performance Brake Pads', slug: 'brake-pads', description: 'Improve braking confidence with quality performance pads.', category: 'Safety Improvements', tags: ['safety', 'performance'], image: '/images/cars/brake-disc.jpg', imageAlt: 'Performance brake disc and pads', benefits: ['Better bite', 'Improved confidence', 'Reduced fade (quality pads)', 'Safer spirited driving'], estimatedBudget: 18000, priceMax: 55000, installationTime: '2 - 4 hours', suitability: 'Most vehicles', difficulty: 'Medium', note: 'Always pair with proper inspection of discs and brake fluid.', isFeatured: false, isActive: true },
  { title: 'Front Lip / Spoiler', slug: 'front-lip', description: 'A sporty exterior touch that sharpens the front profile of daily sedans.', category: 'Exterior Styling', tags: ['exterior', 'budget'], image: '/images/cars/civic-tuned.jpg', imageAlt: 'Tuned Honda Civic with sporty exterior profile', benefits: ['Sportier look', 'Affordable styling', 'Quick install', 'Pairs with body kits'], estimatedBudget: 12000, priceMax: 45000, installationTime: '2 - 4 hours', suitability: 'Sedans and hatchbacks', difficulty: 'Easy', note: 'Professional fitting ensures clean gaps and secure mounting.', isFeatured: false, isActive: true },
];

const offers = [
  { title: 'Eid Special Makeover', slug: 'eid-special', eventName: 'Eid', discountPercentage: 15, badge: 'Seasonal', image: '/images/cars/civic-exterior.jpg', imageAlt: 'Honda Civic exterior makeover offer', description: 'Celebrate Eid with a fresh new look. Get 15% off selected exterior styling and detailing packages for cars like Honda Civic and City.', eligibleServices: ['Body kits', 'Vinyl wraps', 'Alloy wheels', 'Detailing'], startDate: new Date('2026-03-01'), expiryDate: new Date('2026-04-15'), termsAndConditions: ['Discount applies to selected services only.', 'Cannot be combined with other promotions.', 'Booking required in advance to secure slot.', 'Final price depends on vehicle condition and parts.'], isFeatured: true, isActive: true },
  { title: 'New Year, New Drive', slug: 'new-year-deal', eventName: 'New Year', discountPercentage: 20, badge: 'Limited Time', image: '/images/cars/corolla-exterior.jpg', imageAlt: 'Toyota Corolla with performance and style upgrades', description: 'Start the year with an upgrade. Enjoy 20% off performance and comfort packages booked in the campaign window.', eligibleServices: ['Performance exhaust', 'Suspension upgrades', 'Infotainment', 'Interior customization'], startDate: new Date('2026-01-01'), expiryDate: new Date('2026-02-28'), termsAndConditions: ['Valid for appointments booked within the offer period.', 'Parts availability may affect delivery time.', 'Inspection required before final quote.', 'Not valid with other discounts.'], isFeatured: false, isActive: false },
  { title: 'Summer Protection Pack', slug: 'summer-protection', eventName: 'Summer', discountPercentage: 10, badge: 'Popular', image: '/images/cars/yaris-silver.jpg', imageAlt: 'Silver Toyota Yaris protected with summer care package', description: 'Protect your car from heat and dust with 10% off ceramic coating and detailing services. Perfect for daily runners like Toyota Yaris and Corolla.', eligibleServices: ['Ceramic coating', 'Detailing & restoration', 'Window tint (legal shade)'], startDate: new Date('2026-05-01'), expiryDate: new Date('2026-07-31'), termsAndConditions: ['Offer applies to eligible car care services.', 'Vehicle inspection may be needed for coating packages.', 'Appointment slots are subject to availability.', 'Prices may vary by vehicle size and condition.'], isFeatured: true, isActive: true },
  { title: 'Independence Day Offer', slug: 'independence-day', eventName: '14 August', discountPercentage: 14, badge: 'National Day', image: '/images/cars/swift-red.jpg', imageAlt: 'Red Suzuki Swift with styling package offer', description: 'Celebrate 14 August with 14% off styling upgrades. Give your Suzuki Swift, Alto, or Cultus a fresh, proud look.', eligibleServices: ['Paint & wrap accents', 'Lighting upgrades', 'Alloy wheels', 'Interior styling'], startDate: new Date('2026-08-01'), expiryDate: new Date('2026-08-20'), termsAndConditions: ['Discount valid on selected styling services.', 'Limited slots during campaign period.', 'Cannot be combined with other offers.', 'Terms subject to vehicle inspection.'], isFeatured: false, isActive: true },
];

const testimonials = [
  { customerName: 'Usman Ahmad', location: 'Rawalpindi', carModel: 'Honda Civic', rating: 5, review: 'APEX AUTOWORKS completely transformed my Civic. The body kit fitment and paint finish were flawless — it looks like a different car. Professional team and on-time delivery.', customerImage: '', isApproved: true },
  { customerName: 'Sarah Faisal', location: 'Lahore', carModel: 'Toyota Corolla', rating: 4.5, review: 'I got the ceramic coating and ambient lighting done. The attention to detail was impressive and they explained everything clearly. Highly recommended for quality work.', customerImage: '', isApproved: true },
  { customerName: 'Nasir Abbas', location: 'Sahiwal', carModel: 'Toyota Prado', rating: 5, review: 'Booked an alloy wheel and infotainment upgrade. The team helped me pick the right fitment and the installation was super clean. The car feels brand new.', customerImage: '', isApproved: true },
];

const galleryItems = [
  { category: 'exterior', title: 'Honda Civic Exterior Styling', image: '/images/cars/civic-exterior.jpg', imageAlt: 'Honda Civic with tasteful exterior modification', description: 'Clean body styling and road presence for a daily-driven Civic.', carModel: 'Honda Civic', isFeatured: true },
  { category: 'exterior', title: 'Alloy Wheel Upgrade', image: '/images/cars/alloy-wheel.jpg', imageAlt: 'Close-up of a premium alloy wheel on a car', description: 'Premium alloy wheels fitted for a sharper, sportier look.', carModel: 'Honda City', isFeatured: false },
  { category: 'interior', title: 'Premium Leather Cabin', image: '/images/cars/interior-dark.jpg', imageAlt: 'Car interior with premium leather seat upgrade', description: 'Custom upholstery and trim for a refined interior feel.', carModel: 'Toyota Corolla', isFeatured: true },
  { category: 'interior', title: 'Ambient Interior Glow', image: '/images/cars/interior-ambient.jpg', imageAlt: 'Car interior with ambient lighting', description: 'Ambient lighting that gives the cabin a modern character.', carModel: 'Honda Civic', isFeatured: false },
  { category: 'performance', title: 'Performance Exhaust Setup', image: '/images/cars/exhaust.jpg', imageAlt: 'Performance exhaust on a modified car', description: 'Precision exhaust work for a deeper, sportier note.', carModel: 'Honda Civic', isFeatured: false },
  { category: 'exterior', title: 'LED Headlight Upgrade', image: '/images/cars/led-headlight.jpg', imageAlt: 'Modern LED headlight on a car', description: 'Modern lighting upgrade for style and visibility.', carModel: 'Toyota Yaris', isFeatured: false },
  { category: 'exterior', title: 'Toyota Corolla Street Style', image: '/images/cars/corolla-exterior.jpg', imageAlt: 'Toyota Corolla with clean exterior styling', description: 'A practical, clean Corolla setup with tasteful upgrades.', carModel: 'Toyota Corolla', isFeatured: false },
  { category: 'performance', title: 'Braking Performance Upgrade', image: '/images/cars/brake-disc.jpg', imageAlt: 'Performance brake disc close-up', description: 'Upgraded braking components for confident stopping power.', carModel: 'Honda Civic', isFeatured: false },
  { category: 'interior', title: 'Infotainment Upgrade', image: '/images/cars/infotainment-2.jpg', imageAlt: 'Modern car infotainment screen', description: 'A modern touchscreen setup with clean dashboard integration.', carModel: 'Suzuki Cultus', isFeatured: false },
  { category: 'exterior', title: 'Suzuki Swift Sporty Look', image: '/images/cars/swift-red.jpg', imageAlt: 'Red Suzuki Swift with sporty styling', description: 'Hatchback styling that keeps it fun and practical.', carModel: 'Suzuki Swift', isFeatured: false },
  { category: 'exterior', title: 'Honda City Daily Upgrade', image: '/images/cars/city-silver.jpg', imageAlt: 'Silver Honda City parked outdoors', description: 'Subtle upgrades that suit a family sedan perfectly.', carModel: 'Honda City', isFeatured: false },
  { category: 'interior', title: 'Leather Comfort Finish', image: '/images/cars/interior-leather.jpg', imageAlt: 'Car interior with leather seats', description: 'Comfort-focused interior upgrade with premium materials.', carModel: 'Toyota Prado', isFeatured: false },
  { category: 'before-after', title: 'Exterior Refresh', description: 'A practical exterior refresh showing the before and after look.', carModel: 'Toyota Corolla', beforeImage: '/images/cars/corolla-before.jpg', beforeAlt: 'Stock Toyota Corolla before exterior refresh', afterImage: '/images/cars/corolla-exterior.jpg', afterAlt: 'Toyota Corolla after exterior refresh', isFeatured: true },
  { category: 'before-after', title: 'Interior Comfort Upgrade', description: 'Cabin comfort and style upgrade from stock to premium feel.', carModel: 'Suzuki Cultus', beforeImage: '/images/cars/cultus-interior.jpg', beforeAlt: 'Suzuki Cultus interior before upgrade', afterImage: '/images/cars/interior-leather.jpg', afterAlt: 'Car interior after premium comfort upgrade', isFeatured: false },
];

async function upsertBySlug(Model, items, slugField = 'slug') {
  let created = 0;
  let updated = 0;
  for (const item of items) {
    const slug = item[slugField] || slugify(item.title || item.name || '');
    const filter = { [slugField]: slug };
    const existing = await Model.findOne(filter);
    if (existing) {
      await Model.updateOne(filter, { $set: item });
      updated += 1;
    } else {
      await Model.create(item);
      created += 1;
    }
  }
  return { created, updated };
}

async function seedContent() {
  await connectDB();

  const serviceResult = await upsertBySlug(Service, services, 'slug');
  const recommendationResult = await upsertBySlug(Recommendation, recommendations, 'slug');
  const offerResult = await upsertBySlug(Offer, offers, 'slug');

  // Testimonials/gallery don't have natural unique slug in our model; seed only when empty.
  let testimonialResult = { created: 0, skipped: 0 };
  const testimonialCount = await Testimonial.countDocuments();
  if (testimonialCount === 0) {
    await Testimonial.insertMany(testimonials);
    testimonialResult.created = testimonials.length;
  } else {
    testimonialResult.skipped = testimonialCount;
  }

  let galleryResult = { created: 0, skipped: 0 };
  const galleryCount = await GalleryItem.countDocuments();
  if (galleryCount === 0) {
    await GalleryItem.insertMany(galleryItems);
    galleryResult.created = galleryItems.length;
  } else {
    galleryResult.skipped = galleryCount;
  }

  console.log('Seed complete:');
  console.log(`- Services: created ${serviceResult.created}, updated ${serviceResult.updated}`);
  console.log(`- Recommendations: created ${recommendationResult.created}, updated ${recommendationResult.updated}`);
  console.log(`- Offers: created ${offerResult.created}, updated ${offerResult.updated}`);
  console.log(`- Testimonials: created ${testimonialResult.created}${testimonialResult.skipped ? `, skipped (already has ${testimonialResult.skipped})` : ''}`);
  console.log(`- Gallery: created ${galleryResult.created}${galleryResult.skipped ? `, skipped (already has ${galleryResult.skipped})` : ''}`);
}

seedContent()
  .catch((error) => {
    console.error('Content seed failed:', error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await disconnectDB().catch(() => {});
    await mongoose.connection.close().catch(() => {});
  });
