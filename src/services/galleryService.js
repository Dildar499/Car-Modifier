import { api, unwrap } from './api';

export const galleryService = {
  async list(params = {}) {
    const res = await api.get('/gallery', { params });
    return unwrap(res)?.data?.items || [];
  },
  async getById(id) {
    const res = await api.get(`/gallery/${encodeURIComponent(id)}`);
    return unwrap(res)?.data?.item;
  },
  // admin
  async create(payload) {
    const res = await api.post('/gallery', payload);
    return unwrap(res)?.data?.item;
  },
  async update(id, payload) {
    const res = await api.put(`/gallery/${encodeURIComponent(id)}`, payload);
    return unwrap(res)?.data?.item;
  },
  async remove(id) {
    const res = await api.delete(`/gallery/${encodeURIComponent(id)}`);
    return unwrap(res);
  },
};
