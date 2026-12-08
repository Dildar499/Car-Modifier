import { api, unwrap } from './api';

export const adminService = {
  async getStats() {
    const res = await api.get('/admin/stats');
    return unwrap(res)?.data?.stats;
  },
};
