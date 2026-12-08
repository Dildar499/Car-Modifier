// Centralized car imagery for APEX AUTOWERKS.
// Photos are sourced from Pexels (free-to-use license) and downloaded locally so the
// site does not depend on third-party hotlinks. Images focus on everyday Pakistani-market
// models and realistic modification/detailing contexts.
//
// Pexels source IDs are noted next to each import for easy reference.

// Hero / model exteriors
import civicHero from '../assets/images/cars/civic-red-modified.jpg'; // Pexels 16944893
import civicTuned from '../assets/images/cars/civic-tuned.jpg'; // Pexels 20619143
import corollaLahore from '../assets/images/cars/corolla-lahore.jpg'; // Pexels 39353558
import corollaWhite from '../assets/images/cars/corolla-white-beach.jpg'; // Pexels 37620310
import yarisRoad from '../assets/images/cars/yaris-road.jpg'; // Pexels 5733711
import yarisBlack from '../assets/images/cars/yaris-black.jpg'; // Pexels 20595070
import swiftBlue from '../assets/images/cars/swift-blue.jpg'; // Pexels 16840727
import swiftTuned from '../assets/images/cars/swift-tuned.jpg'; // Pexels 16062121
import hondaCityCars from '../assets/images/cars/honda-city-cars.jpg'; // Pexels 825455
import hondaCityModified from '../assets/images/cars/honda-city-modified-pakistan.jpg'; // Pexels 18652618
import hondaSuv from '../assets/images/cars/honda-suv.jpg'; // Pexels 41120973
import hondaHrv from '../assets/images/cars/honda-hrv.jpg'; // Pexels 20796213
import pradoForest from '../assets/images/cars/prado-forest.jpg'; // Pexels 26442870
import pradoSunset from '../assets/images/cars/prado-sunset.jpg'; // Pexels 34166839
import altoForest from '../assets/images/cars/alto-forest.jpg'; // Pexels 21852447
import mehran from '../assets/images/cars/mehran.jpg'; // Pexels 24029610
import cultus from '../assets/images/cars/cultus.jpg'; // Pexels 26546713

// Interiors and close-up modification work
import interiorLeather from '../assets/images/cars/interior-leather.jpg'; // Pexels 34695453
import interiorAmbient from '../assets/images/cars/interior-ambient.jpg'; // Pexels 31727917
import alloyWheel from '../assets/images/cars/alloy-wheel.jpg'; // Pexels 35772523
import ledHeadlight from '../assets/images/cars/led-headlight.jpg'; // Pexels 34198546
import detailingRed from '../assets/images/cars/detailing-red.jpg'; // Pexels 41358035
import detailingProcess from '../assets/images/cars/detailing-process.jpg'; // Pexels 14615262
import brakeDisc from '../assets/images/cars/brake-disc.jpg'; // Pexels 34277923
import exhaust from '../assets/images/cars/exhaust.jpg'; // Pexels 30497323
import infotainment from '../assets/images/cars/infotainment-2.jpg'; // Pexels 8305346

// Local / before-and-after context
import dustyHatchback from '../assets/images/cars/dusty-maruti-800.jpg'; // Pexels 18370776

export const carImages = {
  // Page heroes and wide banners
  heroCivic: civicHero,
  heroCorolla: corollaLahore,
  heroSwift: swiftBlue,
  heroCity: hondaCityCars,
  heroYaris: yarisRoad,
  heroPrado: pradoForest,
  heroBrv: hondaSuv,
  heroCultus: cultus,

  // Model-focused exterior shots
  civicExterior: civicTuned,
  corollaExterior: corollaLahore,
  corollaWhite: corollaWhite,
  yarisExterior: yarisBlack,
  swiftExterior: swiftTuned,
  swiftStock: swiftBlue,
  cityExterior: hondaCityModified,
  brvExterior: hondaHrv,
  pradoExterior: pradoForest,
  pradoDetail: pradoSunset,
  altoExterior: altoForest,
  mehranExterior: mehran,
  cultusExterior: cultus,

  // Interiors and technology
  interiorDark: interiorLeather,
  interiorAmbient: interiorAmbient,
  infotainment: infotainment,

  // Detail and modification close-ups
  alloyWheel: alloyWheel,
  ledHeadlight: ledHeadlight,
  detailing: detailingRed,
  detailingProcess: detailingProcess,
  brakeService: brakeDisc,
  exhaust: exhaust,

  // Before-and-after / local context
  dustyHatchback: dustyHatchback,
};

export default carImages;
