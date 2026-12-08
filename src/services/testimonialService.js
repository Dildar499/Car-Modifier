import { api, unwrap } from './api';

export const testimonialService = {
  async listApproved() {
    const res = await api.get('/testimonials');
    return unwrap(res)?.data?.testimonials || [];
  },
  async submit(payload) {
    const res = await api.post('/testimonials', payload);
    return unwrap(res)?.data?.testimonial;
  },
  // admin
  async adminList() {
    const res = await api.get('/testimonials/admin/all');
    return unwrap(res)?.data?.testimonials || [];
  },
  async approve(id, isApproved = true) {
    const res = await api.patch(`/testimonials/${encodeURIComponent(id)}/approve`, { isApproved });
    return unwrap(res)?.data?.testimonial;
  },
  async update(id, payload) {
    const res = await api.put(`/testimonials/${encodeURIComponent(id)}`, payload);
    return unwrap(res)?.data?.testimonial;
  },
  async remove(id) {
    const res = await api.delete(`/testimonials/${encodeURIComponent(id)}`);
    return unwrap(res);
  },
};
