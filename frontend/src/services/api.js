/**
 * LeafGuard - API Service
 * Built by Ezra
 */

import axios from 'axios';

const BASE_URL = process.env.REACT_APP_API_URL || 'http://127.0.0.1:5000/api';

const api = axios.create({
  baseURL: BASE_URL,
  timeout: 60000,  // 60s — model inference can be slow on free Render tier
});

// Attach JWT token to every request automatically
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('leafguard_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Handle token expiry globally
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('leafguard_token');
      localStorage.removeItem('leafguard_user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export default api;
