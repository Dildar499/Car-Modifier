import { api, unwrap, AUTH_TOKEN_KEY, AUTH_USER_KEY } from './api';

export const authService = {
  async login(credentials) {
    const res = await api.post('/auth/login', credentials);
    const data = unwrap(res)?.data;
    if (data?.token) localStorage.setItem(AUTH_TOKEN_KEY, data.token);
    if (data?.admin) localStorage.setItem(AUTH_USER_KEY, JSON.stringify(data.admin));
    return data;
  },

  async me() {
    const res = await api.get('/auth/me');
    return unwrap(res)?.data?.admin || null;
  },

  async logout() {
    try {
      await api.post('/auth/logout');
    } finally {
      localStorage.removeItem(AUTH_TOKEN_KEY);
      localStorage.removeItem(AUTH_USER_KEY);
    }
  },

  getStoredAdmin() {
    try {
      const raw = localStorage.getItem(AUTH_USER_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  },

  getToken() {
    return localStorage.getItem(AUTH_TOKEN_KEY);
  },
};
