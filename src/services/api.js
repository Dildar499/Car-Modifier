import axios from 'axios';

const API_BASE_URL = (import.meta.env.VITE_API_URL || 'http://localhost:5000/api').replace(/\/$/, '');
export const AUTH_TOKEN_KEY = 'apex_admin_token';
export const AUTH_USER_KEY = 'apex_admin_user';

export const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 15000,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem(AUTH_TOKEN_KEY);
  if (token) {
    config.headers = config.headers || {};
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export function getApiErrorMessage(error, fallback = 'Something went wrong. Please try again.') {
  if (error?.response?.data?.message) return error.response.data.message;
  if (error?.response?.data?.errors?.length) {
    return error.response.data.errors.map((e) => e.message).filter(Boolean).join(' ');
  }
  if (error?.message === 'Network Error') return 'Unable to connect to server. Please check your connection and try again.';
  if (error?.code === 'ECONNABORTED') return 'The request took too long. Please try again.';
  return error?.message || fallback;
}

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error?.response?.status;
    const normalized = {
      ...error,
      status,
      userMessage: getApiErrorMessage(error),
      data: error?.response?.data,
    };

    if (status === 401) {
      // Let auth context/pages decide; also clear stale token to avoid loops.
      const hadToken = !!localStorage.getItem(AUTH_TOKEN_KEY);
      localStorage.removeItem(AUTH_TOKEN_KEY);
      localStorage.removeItem(AUTH_USER_KEY);
      if (hadToken) {
        window.dispatchEvent(new CustomEvent('apex-auth-logout', { detail: { reason: 'expired' } }));
      }
    }

    return Promise.reject(normalized);
  }
);

export function unwrap(response) {
  return response?.data;
}

export function getErrorMessage(error, fallback) {
  return error?.userMessage || getApiErrorMessage(error, fallback);
}
