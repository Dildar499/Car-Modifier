// Frontend-only mock pricing for the budget estimator.
// Prices are estimates (PKR) and may vary by vehicle and parts.

export const estimatorCategories = [
  { id: 'exterior', label: 'Exterior' },
  { id: 'interior', label: 'Interior' },
  { id: 'performance', label: 'Performance' },
  { id: 'care', label: 'Car Care' },
];

export const estimatorMods = [
  { id: 'body-kit', category: 'exterior', name: 'Body Kit (Front/Side/Rear)', price: 85000, labor: 15000, time: '2-4 days' },
  { id: 'spoiler', category: 'exterior', name: 'Rear Spoiler', price: 12000, labor: 2500, time: '2-3 hours' },
  { id: 'alloy-wheels', category: 'exterior', name: 'Alloy Wheels (Set of 4)', price: 120000, labor: 5000, time: 'Same day' },
  { id: 'vinyl-wrap', category: 'exterior', name: 'Vinyl Wrap (Full / Partial)', price: 65000, labor: 10000, time: '2-5 days' },
  { id: 'led-headlights', category: 'exterior', name: 'LED Headlights / DRLs', price: 18000, labor: 2500, time: '3-4 hours' },
  { id: 'window-tint', category: 'exterior', name: 'Window Tint (Legal Shade)', price: 8000, labor: 1500, time: '3-5 hours' },

  { id: 'leather-seats', category: 'interior', name: 'Leather Seat Upholstery', price: 55000, labor: 8000, time: '1-2 days' },
  { id: 'ambient-lighting', category: 'interior', name: 'Ambient Cabin Lighting', price: 12000, labor: 3000, time: '3-5 hours' },
  { id: 'infotainment', category: 'interior', name: 'Android Infotainment System', price: 35000, labor: 4000, time: '2-4 hours' },
  { id: 'sound-system', category: 'interior', name: 'Sound System Upgrade', price: 25000, labor: 3500, time: '3-5 hours' },
  { id: 'floor-mats', category: 'interior', name: 'Premium Floor Mats / Liners', price: 6000, labor: 0, time: '30 mins' },

  { id: 'exhaust', category: 'performance', name: 'Performance Exhaust Upgrade', price: 45000, labor: 6000, time: '4-8 hours' },
  { id: 'suspension', category: 'performance', name: 'Suspension / Lowering Kit', price: 55000, labor: 8000, time: '1 day' },
  { id: 'brakes', category: 'performance', name: 'Brake Pads & Rotors Upgrade', price: 28000, labor: 5000, time: '4-6 hours' },
  { id: 'air-intake', category: 'performance', name: 'Performance Air Intake', price: 18000, labor: 2500, time: '2-3 hours' },

  { id: 'ceramic-coating', category: 'care', name: 'Ceramic Coating', price: 25000, labor: 5000, time: '1-2 days' },
  { id: 'ppf', category: 'care', name: 'Paint Protection Film (PPF)', price: 45000, labor: 8000, time: '1-3 days' },
  { id: 'detailing', category: 'care', name: 'Full Interior & Exterior Detailing', price: 12000, labor: 0, time: 'Same day' },
  { id: 'polishing', category: 'care', name: 'Paint Correction & Polishing', price: 15000, labor: 0, time: '1 day' },
];
