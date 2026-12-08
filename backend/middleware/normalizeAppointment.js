export function normalizeAppointment(req, _res, next) {
  const b = req.body || {};

  // Accept frontend aliases while keeping API spec field names.
  if (!b.customerName && b.fullName) b.customerName = b.fullName;
  if (!b.selectedService && b.serviceId) b.selectedService = b.serviceId;
  if (!b.selectedService && b.serviceName) b.selectedService = b.serviceName;
  if (!b.modificationCategory && b.category) b.modificationCategory = b.category;
  if (!b.appointmentDate && b.preferredDate) b.appointmentDate = b.preferredDate;
  if (!b.appointmentTime && b.preferredTime) b.appointmentTime = b.preferredTime;
  if (b.estimatedBudget === '' || b.estimatedBudget === undefined || b.estimatedBudget === null) {
    delete b.estimatedBudget;
  }

  req.body = b;
  next();
}
