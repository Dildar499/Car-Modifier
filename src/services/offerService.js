import { api, unwrap } from './api';

export const offerService = {
  async list() {
    const res = await api.get('/offers');
    return unwrap(res)?.data?.offers || [];
  },
  async listActive() {
    const res = await api.get('/offers/active');
    return unwrap(res)?.data?.offers || [];
  },
  async getById(id) {
    const res = await api.get(`/offers/${encodeURIComponent(id)}`);
    return unwrap(res)?.data?.offer;
  },
  // admin
  async adminList() {
    const res = await api.get('/offers/admin/all');
    return unwrap(res)?.data?.offers || [];
  },
  async create(payload) {
    const res = await api.post('/offers', payload);
    return unwrap(res)?.data?.offer;
  },
  async update(id, payload) {
    const res = await api.put(`/offers/${encodeURIComponent(id)}`, payload);
    return unwrap(res)?.data?.offer;
  },
  async remove(id) {
    const res = await api.delete(`/offers/${encodeURIComponent(id)}`);
    return unwrap(res);
  },
};
