import { carImages } from '../data/carImages';

const fallback = carImages.heroCivic;

export function resolveImageUrl(value) {
  if (!value || typeof value !== 'string') return fallback;
  const trimmed = value.trim();
  if (!trimmed) return fallback;
  if (/^(https?:)?\/\//i.test(trimmed) || trimmed.startsWith('data:') || trimmed.startsWith('blob:')) return trimmed;
  if (trimmed.startsWith('/')) return trimmed; // Vite public/ or backend-served path
  // Legacy db value like "images/cars/foo.jpg"
  return `/${trimmed.replace(/^\/+/, '')}`;
}

export function getServiceImage(service) {
  return resolveImageUrl(service?.image || service?.imageUrl);
}
