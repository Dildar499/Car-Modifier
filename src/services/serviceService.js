import { api, unwrap } from './api';

export const serviceService = {
  async list(params = {}) {
    const res = await api.get('/services', { params });
    return unwrap(res)?.data;
  },
  async getByIdOrSlug(idOrSlug) {
    const res = await api.get(`/services/${encodeURIComponent(idOrSlug)}`);
    return unwrap(res)?.data?.service;
  },
  async listByCategory(category) {
    const res = await api.get(`/services/category/${encodeURIComponent(category)}`);
    return unwrap(res)?.data;
  },
  // admin
  async adminList() {
    const res = await api.get('/services/admin/all');
    return unwrap(res)?.data?.services || [];
  },
  async create(payload) {
    const res = await api.post('/services', payload);
    return unwrap(res)?.data?.service;
  },
  async update(id, payload) {
    const res = await api.put(`/services/${encodeURIComponent(id)}`, payload);
    return unwrap(res)?.data?.service;
  },
  async remove(id) {
    const res = await api.delete(`/services/${encodeURIComponent(id)}`);
    return unwrap(res);
  },
};
