export function ok(res, { statusCode = 200, message = 'Success', data = null, meta }) {
  const body = { success: true, message, data };
  if (meta !== undefined) body.meta = meta;
  return res.status(statusCode).json(body);
}
