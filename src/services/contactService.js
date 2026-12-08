import { api, unwrap } from './api';

export const contactService = {
  async submit(payload) {
    const res = await api.post('/contact', payload);
    return unwrap(res)?.data?.contact;
  },
  // admin
  async list(params = {}) {
    const res = await api.get('/contact', { params });
    return unwrap(res)?.data?.messages || [];
  },
  async getById(id) {
    const res = await api.get(`/contact/${encodeURIComponent(id)}`);
    return unwrap(res)?.data?.message;
  },
  async updateStatus(id, status) {
    const res = await api.patch(`/contact/${encodeURIComponent(id)}/status`, { status });
    return unwrap(res)?.data?.message;
  },
  async remove(id) {
    const res = await api.delete(`/contact/${encodeURIComponent(id)}`);
    return unwrap(res);
  },
};
