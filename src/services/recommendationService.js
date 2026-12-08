import { api, unwrap } from './api';

export const recommendationService = {
  async list(params = {}) {
    const res = await api.get('/recommendations', { params });
    return unwrap(res)?.data;
  },
  async getById(id) {
    const res = await api.get(`/recommendations/${encodeURIComponent(id)}`);
    return unwrap(res)?.data?.recommendation;
  },
  async listByCategory(category) {
    const res = await api.get(`/recommendations/category/${encodeURIComponent(category)}`);
    return unwrap(res)?.data?.recommendations || [];
  },
  // admin
  async adminList() {
    const res = await api.get('/recommendations/admin/all');
    return unwrap(res)?.data?.recommendations || [];
  },
  async create(payload) {
    const res = await api.post('/recommendations', payload);
    return unwrap(res)?.data?.recommendation;
  },
  async update(id, payload) {
    const res = await api.put(`/recommendations/${encodeURIComponent(id)}`, payload);
    return unwrap(res)?.data?.recommendation;
  },
  async remove(id) {
    const res = await api.delete(`/recommendations/${encodeURIComponent(id)}`);
    return unwrap(res);
  },
};
