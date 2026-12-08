import { isPastDate } from './format';

export const isEmail = (value = '') => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());

export const isPhone = (value = '') => {
  const digits = value.replace(/[\s\-()]/g, '');
  return /^(\+?\d{10,15})$/.test(digits);
};

export const required = (value) => String(value ?? '').trim().length > 0;

export const validateBooking = (values) => {
  const errors = {};

  if (!required(values.fullName)) errors.fullName = 'Full name is required.';
  else if (values.fullName.trim().length < 3) errors.fullName = 'Please enter your full name.';

  if (!required(values.email)) errors.email = 'Email address is required.';
  else if (!isEmail(values.email)) errors.email = 'Please enter a valid email address.';

  if (!required(values.phone)) errors.phone = 'Phone number is required.';
  else if (!isPhone(values.phone)) errors.phone = 'Please enter a valid phone number (10-15 digits).';

  if (!required(values.carBrand)) errors.carBrand = 'Please select a car brand.';
  if (!required(values.carModel)) errors.carModel = 'Please select a car model.';
  if (!required(values.carYear)) errors.carYear = 'Please select the manufacturing year.';

  if (!required(values.serviceId)) errors.serviceId = 'Please select a service.';
  if (!required(values.category)) errors.category = 'Please select a modification category.';

  if (!required(values.preferredDate)) errors.preferredDate = 'Preferred date is required.';
  else if (isPastDate(values.preferredDate)) errors.preferredDate = 'Please choose a date from today onward.';

  if (!required(values.preferredTime)) errors.preferredTime = 'Please select a time slot.';

  if (values.message && values.message.trim().length > 600) {
    errors.message = 'Message should be under 600 characters.';
  }

  return errors;
};

export const validateContact = (values) => {
  const errors = {};
  if (!required(values.name)) errors.name = 'Your name is required.';
  if (!required(values.email)) errors.email = 'Email is required.';
  else if (!isEmail(values.email)) errors.email = 'Please enter a valid email address.';
  if (!required(values.phone)) errors.phone = 'Phone number is required.';
  else if (!isPhone(values.phone)) errors.phone = 'Please enter a valid phone number.';
  if (!required(values.subject)) errors.subject = 'Please select a subject.';
  if (!required(values.message)) errors.message = 'Please enter your message.';
  else if (values.message.trim().length < 10) errors.message = 'Message should be at least 10 characters.';
  return errors;
};
