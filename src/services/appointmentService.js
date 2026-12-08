import { api, unwrap } from './api';

export const appointmentService = {
  async create(payload) {
    const res = await api.post('/appointments', payload);
    return unwrap(res)?.data?.appointment;
  },
  async getAvailability(date) {
    const res = await api.get('/appointments/availability', { params: { date } });
    return unwrap(res)?.data;
  },
  // admin
  async list(params = {}) {
    const res = await api.get('/appointments', { params });
    return unwrap(res)?.data;
  },
  async getById(id) {
    const res = await api.get(`/appointments/${encodeURIComponent(id)}`);
    return unwrap(res)?.data?.appointment;
  },
  async updateStatus(id, status) {
    const res = await api.patch(`/appointments/${encodeURIComponent(id)}/status`, { status });
    return unwrap(res)?.data?.appointment;
  },
  async remove(id) {
    const res = await api.delete(`/appointments/${encodeURIComponent(id)}`);
    return unwrap(res);
  },
};
