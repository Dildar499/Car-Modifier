import { ContactMessage } from '../models/ContactMessage.js';
import { ApiError } from '../utils/ApiError.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { ok } from '../utils/ApiResponse.js';

export const createContactMessage = asyncHandler(async (req, res) => {
  const message = await ContactMessage.create({
    name: req.body.name,
    email: req.body.email,
    phone: req.body.phone,
    subject: req.body.subject,
    message: req.body.message,
  });

  return ok(res, {
    statusCode: 201,
    message: 'Message received. We will get back to you soon.',
    data: { contact: { id: message._id, status: message.status, createdAt: message.createdAt } },
  });
});

export const getContactMessages = asyncHandler(async (req, res) => {
  const { status } = req.query;
  const filter = {};
  if (status) filter.status = status;
  const messages = await ContactMessage.find(filter).sort({ createdAt: -1 });
  return ok(res, { message: 'Contact messages fetched', data: { messages } });
});

export const getContactMessageById = asyncHandler(async (req, res) => {
  const message = await ContactMessage.findById(req.params.id);
  if (!message) throw new ApiError(404, 'Contact message not found');
  return ok(res, { message: 'Contact message fetched', data: { message } });
});

export const updateContactStatus = asyncHandler(async (req, res) => {
  const message = await ContactMessage.findById(req.params.id);
  if (!message) throw new ApiError(404, 'Contact message not found');
  message.status = req.body.status;
  await message.save();
  return ok(res, { message: 'Contact status updated', data: { message } });
});

export const deleteContactMessage = asyncHandler(async (req, res) => {
  const message = await ContactMessage.findById(req.params.id);
  if (!message) throw new ApiError(404, 'Contact message not found');
  await message.deleteOne();
  return ok(res, { message: 'Contact message deleted', data: null });
});
