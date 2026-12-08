import { carImages } from './carImages';

export const SERVICE_CATEGORIES = [
  { id: 'all', label: 'All Services' },
  { id: 'exterior', label: 'Exterior' },
  { id: 'interior', label: 'Interior' },
  { id: 'performance', label: 'Performance' },
  { id: 'care', label: 'Car Care' },
];

export const services = [
  {
    id: 'custom-body-kit',
    name: 'Custom Body Kit',
    category: 'exterior',
    categoryLabel: 'Exterior Modifications',
    price: 85000,
    priceMax: 250000,
    duration: '2 - 4 days',
    image: carImages.civicExterior,
    imageAlt: 'Modified Honda Civic with custom body kit styling',
    shortDescription:
      'Aggressive, aerodynamic body kits fitted with precision for a bold road presence.',
    description:
      'Transform your vehicle\'s stance with a professionally fitted body kit. We source and install premium front lips, side skirts, rear diffusers, and wide-body components with factory-level fitment and finish. Popular for Honda Civic, Corolla, and Swift owners looking for a sporty everyday look.',
    includes: ['Front lip / bumper styling', 'Side skirts', 'Rear diffuser', 'Professional fitment & alignment', 'Paint-matching (optional)'],
    note: 'Final quotation depends on vehicle model, kit brand, and paint requirements.',
  },
  {
    id: 'alloy-wheels-upgrade',
    name: 'Alloy Wheels Upgrade',
    category: 'exterior',
    categoryLabel: 'Exterior Modifications',
    price: 120000,
    priceMax: 450000,
    duration: 'Same day',
    image: carImages.alloyWheel,
    imageAlt: 'Close-up of a premium alloy wheel upgrade',
    shortDescription:
      'Premium alloy wheels that elevate style, handling, and road presence.',
    description:
      'Choose from a curated range of premium alloy wheels sized and fitted for your vehicle. We handle fitment, balancing, and alignment to ensure the perfect look and a safe, smooth ride for everyday cars like Toyota Yaris, Corolla, and City.',
    includes: ['Wheel selection consultation', 'Professional fitment', 'Balancing & alignment check', 'Lug nuts & valve fitting'],
    note: 'Pricing varies by size, brand, and tyre package. Fitment confirmed per vehicle.',
  },
  {
    id: 'premium-paint-wrap',
    name: 'Premium Paint & Vinyl Wrap',
    category: 'exterior',
    categoryLabel: 'Exterior Modifications',
    price: 65000,
    priceMax: 350000,
    duration: '2 - 5 days',
    image: carImages.swiftExterior,
    imageAlt: 'Suzuki Swift with premium vinyl wrap and exterior styling',
    shortDescription:
      'Custom paint finishes and vinyl wraps that protect and completely redefine your look.',
    description:
      'From gloss and matte wraps to specialty finishes and custom paint accents, our wrap specialists deliver a flawless, bubble-free finish that turns heads while protecting original paint. A popular choice for Suzuki Swift, Cultus, and Alto owners.',
    includes: ['Surface preparation', 'Premium vinyl material', 'Precision installation', 'Edge & seam finishing', 'Aftercare guidance'],
    note: 'Full wraps, partial wraps, and custom paint quoted after inspection.',
  },
  {
    id: 'led-lighting-package',
    name: 'LED Lighting Package',
    category: 'exterior',
    categoryLabel: 'Exterior Modifications',
    price: 15000,
    priceMax: 75000,
    duration: '3 - 6 hours',
    image: carImages.ledHeadlight,
    imageAlt: 'LED headlight upgrade on a car',
    shortDescription:
      'High-performance LED headlights, DRLs, and taillights for style and visibility.',
    description:
      'Upgrade to crisp, modern LED lighting for improved night visibility and a premium signature look. Options include projector headlights, DRLs, fog lamps, and smoked taillights for models like Honda City, Civic, and Corolla.',
    includes: ['Headlight/taillight upgrade', 'Wiring & relay setup', 'Beam alignment', 'Function testing'],
    note: 'We recommend road-legal lighting configurations suited to your vehicle.',
  },
  {
    id: 'leather-interior-upgrade',
    name: 'Leather Interior Upgrade',
    category: 'interior',
    categoryLabel: 'Interior Modifications',
    price: 55000,
    priceMax: 180000,
    duration: '1 - 3 days',
    image: carImages.interiorDark,
    imageAlt: 'Premium leather seat upgrade in a car interior',
    shortDescription:
      'Hand-finished leather seats and trim for a luxurious, comfortable cabin.',
    description:
      'Reimagine your cabin with premium leather or leatherette upholstery, contrast stitching, and refined trim. Crafted for comfort, durability, and a factory-plus finish for daily drivers like Toyota Corolla, Honda Civic, and City.',
    includes: ['Seat upholstery', 'Door panel accents', 'Contrast stitching options', 'Foam & fitment refinement'],
    note: 'Material and color options discussed during consultation. Pricing per vehicle size.',
  },
  {
    id: 'ambient-lighting',
    name: 'Ambient Cabin Lighting',
    category: 'interior',
    categoryLabel: 'Interior Modifications',
    price: 12000,
    priceMax: 45000,
    duration: '3 - 5 hours',
    image: carImages.interiorAmbient,
    imageAlt: 'Car cabin with ambient interior lighting',
    shortDescription:
      'Multi-color ambient lighting that gives your interior a modern, premium mood.',
    description:
      'Add a sophisticated glow to your cabin with app-controlled ambient lighting strips integrated into dashboards, doors, and footwells for a modern luxury feel in cars like Honda Civic, City, and Corolla.',
    includes: ['Ambient light strips', 'App/remote control setup', 'Hidden wiring', 'Color & brightness configuration'],
    note: 'Configurations available for most vehicle models.',
  },
  {
    id: 'infotainment-system',
    name: 'Android Infotainment System',
    category: 'interior',
    categoryLabel: 'Interior Modifications',
    price: 25000,
    priceMax: 95000,
    duration: '2 - 4 hours',
    image: carImages.infotainment,
    imageAlt: 'Android infotainment touchscreen installed in a car dashboard',
    shortDescription:
      'Modern touchscreen infotainment with navigation, CarPlay/Android Auto, and more.',
    description:
      'Upgrade your drive with a feature-rich infotainment unit offering navigation, Bluetooth, reverse camera support, Apple CarPlay/Android Auto, and a crisp display. Great for family cars like Honda BR-V, Toyota Corolla, and Suzuki Swift.',
    includes: ['Head unit installation', 'Wiring harness & fascia', 'Steering control integration (where supported)', 'Camera input setup'],
    note: 'Compatibility confirmed per vehicle model and trim.',
  },
  {
    id: 'performance-exhaust',
    name: 'Performance Exhaust Upgrade',
    category: 'performance',
    categoryLabel: 'Performance Upgrades',
    price: 45000,
    priceMax: 180000,
    duration: '4 - 8 hours',
    image: carImages.exhaust,
    imageAlt: 'Performance exhaust installation for a Honda Civic',
    shortDescription:
      'A deeper, sportier exhaust note with improved flow and premium tips.',
    description:
      'Enhance your car\'s character with a performance exhaust system designed for better flow, a refined sporty tone, and a premium finish. Options from axle-back to cat-back systems for cars like Honda Civic and Swift.',
    includes: ['Exhaust system fitment', 'Hanger & seal checks', 'Tip alignment', 'Sound & leak inspection'],
    note: 'We advise on road-legal, noise-compliant options for your area.',
  },
  {
    id: 'suspension-upgrade',
    name: 'Suspension & Handling Upgrade',
    category: 'performance',
    categoryLabel: 'Performance Upgrades',
    price: 35000,
    priceMax: 160000,
    duration: '1 day',
    image: carImages.pradoExterior,
    imageAlt: 'Toyota Prado suspension and handling upgrade',
    shortDescription:
      'Sharper handling and a confident stance with quality suspension components.',
    description:
      'Improve ride control and road feel with upgraded shocks, lowering springs, or coilover setups. We tune for a balanced blend of comfort and performance suited to local roads and SUVs like Toyota Prado as well as sedans.',
    includes: ['Component installation', 'Ride height setup (where applicable)', 'Wheel alignment', 'Road test'],
    note: 'Recommended setup depends on vehicle use and road conditions.',
  },
  {
    id: 'brake-upgrade',
    name: 'Performance Brake Upgrade',
    category: 'performance',
    categoryLabel: 'Performance Upgrades',
    price: 28000,
    priceMax: 120000,
    duration: '4 - 6 hours',
    image: carImages.brakeService,
    imageAlt: 'Brake service and performance brake upgrade',
    shortDescription:
      'Reliable stopping power with performance pads, rotors, and braided lines.',
    description:
      'Boost braking confidence with high-quality pads, drilled/slotted rotors, and performance fluid. A practical safety and performance upgrade for spirited driving in cars like Honda Civic, Corolla, and Yaris.',
    includes: ['Pad & rotor installation', 'Brake fluid service', 'Caliper inspection', 'Bedding guidance'],
    note: 'Component selection based on vehicle model and driving needs.',
  },
  {
    id: 'ceramic-coating',
    name: 'Ceramic Coating',
    category: 'care',
    categoryLabel: 'Car Care & Protection',
    price: 25000,
    priceMax: 85000,
    duration: '1 - 2 days',
    image: carImages.detailing,
    imageAlt: 'Car receiving ceramic coating and paint protection',
    shortDescription:
      'Long-lasting paint protection with a deep, hydrophobic gloss finish.',
    description:
      'Protect your paint with a professional-grade ceramic coating that repels water, resists UV and contaminants, and delivers a mirror-like gloss that lasts. Ideal for keeping daily cars like Toyota Corolla and Honda City looking new.',
    includes: ['Paint decontamination', 'Machine polish prep', 'Ceramic coating application', 'Curing & inspection', 'Aftercare kit guidance'],
    note: 'Durability and pricing depend on coating package and paint condition.',
  },
  {
    id: 'ppf-detailing',
    name: 'Paint Protection Film & Detailing',
    category: 'care',
    categoryLabel: 'Car Care & Protection',
    price: 35000,
    priceMax: 250000,
    duration: '1 - 3 days',
    image: carImages.mehranExterior,
    imageAlt: 'Suzuki Mehran detailing and paint protection care',
    shortDescription:
      'Invisible PPF and premium detailing to preserve your car\'s showroom finish.',
    description:
      'Shield high-impact areas or the full body with paint protection film, paired with meticulous interior and exterior detailing for a true showroom result. Perfect for affordable daily-use cars like Suzuki Mehran and Alto as well as sedans.',
    includes: ['Surface prep & decontamination', 'PPF installation (selected panels/full)', 'Interior deep clean', 'Trim & glass treatment'],
    note: 'Coverage area and film brand determine the final quote.',
  },
];

export const getServiceById = (id) => services.find((s) => s.id === id);
export const getFeaturedServices = () => services.slice(0, 4);
