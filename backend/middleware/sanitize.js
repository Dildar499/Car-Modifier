const hasDollarOrDotKey = (value) => {
  if (!value || typeof value !== 'object') return false;
  if (Array.isArray(value)) return value.some(hasDollarOrDotKey);
  return Object.keys(value).some((key) => key.startsWith('$') || key.includes('.') || hasDollarOrDotKey(value[key]));
};

const sanitizeValue = (value) => {
  if (Array.isArray(value)) return value.map(sanitizeValue);
  if (value && typeof value === 'object') {
    const clean = {};
    for (const [key, val] of Object.entries(value)) {
      if (key.startsWith('$') || key.includes('.')) continue;
      clean[key] = sanitizeValue(val);
    }
    return clean;
  }
  return value;
};

export function sanitizeRequest(req, _res, next) {
  if (req.body && typeof req.body === 'object') req.body = sanitizeValue(req.body);
  if (req.params && typeof req.params === 'object') req.params = sanitizeValue(req.params);
  // req.query may be getter-only in Express 5; sanitize by mutating keys.
  if (req.query && typeof req.query === 'object') {
    for (const key of Object.keys(req.query)) {
      if (key.startsWith('$') || key.includes('.')) {
        delete req.query[key];
      } else {
        req.query[key] = sanitizeValue(req.query[key]);
      }
    }
  }
  return next();
}

export function rejectMongoOperators(req, res, next) {
  // extra guard for explicit operator injection attempts
  if (hasDollarOrDotKey(req.body) || hasDollarOrDotKey(req.params)) {
    return res.status(400).json({ success: false, message: 'Invalid request payload' });
  }
  return next();
}
