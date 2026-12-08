import assert from 'node:assert/strict';
import mongoose from 'mongoose';
import { MongoMemoryServer } from 'mongodb-memory-server';

const mongod = await MongoMemoryServer.create();

process.env.NODE_ENV = 'test';
process.env.PORT = '5055';
process.env.MONGO_URI = mongod.getUri('apex-test');
process.env.JWT_SECRET = 'test-secret-for-apex-autoworks';
process.env.CLIENT_URL = 'http://localhost:5173';
process.env.ADMIN_NAME = 'Test Admin';
process.env.ADMIN_EMAIL = 'admin@test.com';
process.env.ADMIN_PASSWORD = 'Password123!';

const { default: app } = await import('../server.js');
const { connectDB } = await import('../config/db.js');
const { Admin } = await import('../models/Admin.js');

await connectDB();

const server = app.listen(0);
const base = `http://127.0.0.1:${server.address().port}/api`;

async function req(path, options = {}) {
  const res = await fetch(`${base}${path}`, {
    ...options,
    headers: { 'Content-Type': 'application/json', ...(options.headers || {}) },
  });
  const body = await res.json().catch(() => null);
  return { status: res.status, body };
}

try {
  const health = await req('/health');
  assert.equal(health.status, 200);
  assert.equal(health.body.success, true);

  await Admin.create({ name: process.env.ADMIN_NAME, email: process.env.ADMIN_EMAIL, password: process.env.ADMIN_PASSWORD, role: 'admin' });
  const login = await req('/auth/login', { method: 'POST', body: JSON.stringify({ email: process.env.ADMIN_EMAIL, password: process.env.ADMIN_PASSWORD }) });
  assert.equal(login.status, 200);
  const token = login.body.data.token;
  assert.ok(token);

  const me = await req('/auth/me', { headers: { Authorization: `Bearer ${token}` } });
  assert.equal(me.status, 200);
  assert.equal(me.body.data.admin.email, process.env.ADMIN_EMAIL);

  const serviceRes = await req('/services', {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}` },
    body: JSON.stringify({
      title: 'Custom Body Kit',
      categoryKey: 'exterior',
      description: 'Body kit service',
      shortDescription: 'Body kit',
      image: '/images/cars/civic-red-modified.jpg',
      startingPrice: 85000,
      priceMax: 250000,
      estimatedDuration: '2 - 4 days',
      benefits: ['Look'],
      includes: ['Kit'],
      isActive: true,
    }),
  });
  assert.equal(serviceRes.status, 201, JSON.stringify(serviceRes.body));
  const serviceId = serviceRes.body.data.service.id;
  assert.equal(serviceId, 'custom-body-kit');

  const publicServices = await req('/services');
  assert.equal(publicServices.status, 200);
  assert.equal(publicServices.body.data.services.length, 1);

  const booking = await req('/appointments', {
    method: 'POST',
    body: JSON.stringify({
      fullName: 'Ali Khan',
      email: 'ali@example.com',
      phone: '+923001234567',
      carBrand: 'Honda',
      carModel: 'Civic',
      carYear: '2022',
      serviceId: 'custom-body-kit',
      category: 'exterior',
      preferredDate: '2026-12-20',
      preferredTime: '10:00 AM',
      message: 'Please call before appointment',
    }),
  });
  assert.equal(booking.status, 201, JSON.stringify(booking.body));
  assert.equal(booking.body.data.appointment.status, 'Pending');

  const conflict = await req('/appointments', {
    method: 'POST',
    body: JSON.stringify({
      customerName: 'Usman',
      email: 'usman@example.com',
      phone: '+923001234568',
      carBrand: 'Toyota',
      carModel: 'Corolla',
      carYear: '2021',
      selectedService: 'custom-body-kit',
      modificationCategory: 'exterior',
      appointmentDate: '2026-12-20',
      appointmentTime: '10:00 AM',
    }),
  });
  assert.equal(conflict.status, 409, JSON.stringify(conflict.body));

  const availability = await req('/appointments/availability?date=2026-12-20');
  assert.equal(availability.status, 200);
  const tenAm = availability.body.data.slots.find((s) => s.time === '10:00 AM');
  assert.equal(tenAm.available, false);

  const contact = await req('/contact', {
    method: 'POST',
    body: JSON.stringify({ name: 'Test User', email: 'test@example.com', phone: '+923001234567', subject: 'Question', message: 'I need details about body kits.' }),
  });
  assert.equal(contact.status, 201, JSON.stringify(contact.body));

  const appointments = await req('/appointments', { headers: { Authorization: `Bearer ${token}` } });
  assert.equal(appointments.status, 200);
  assert.equal(appointments.body.data.appointments.length, 1);

  console.log('API smoke test passed');
  console.log(JSON.stringify({
    health: health.status,
    login: login.status,
    createService: serviceRes.status,
    createAppointment: booking.status,
    conflict: conflict.status,
    contact: contact.status,
    appointments: appointments.body.data.appointments.length,
  }, null, 2));
} finally {
  await mongoose.disconnect().catch(() => {});
  await mongod.stop().catch(() => {});
  server.close();
}
