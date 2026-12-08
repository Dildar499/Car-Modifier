export const formatPrice = (amount) => {
  const num = Number(amount) || 0;
  return `Rs. ${num.toLocaleString('en-PK')}`;
};

export const formatPriceRange = (min, max) => {
  if (!max || min === max) return formatPrice(min);
  return `${formatPrice(min)} - ${formatPrice(max)}`;
};

export const slugify = (text = '') =>
  text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');

export const todayISO = () => {
  const d = new Date();
  const pad = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
};

export const isPastDate = (dateStr) => {
  if (!dateStr) return false;
  return dateStr < todayISO();
};

export const makeRef = () => {
  const d = new Date();
  const pad = (n) => String(n).padStart(2, '0');
  const stamp = `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}`;
  const rand = Math.random().toString(36).slice(2, 7).toUpperCase();
  return `APX-${stamp}-${rand}`;
};
