const apiBase = (import.meta.env.VITE_API_URL || 'http://localhost:5000') + '/api';

import axios from 'axios';

const api = axios.create({
  baseURL: apiBase,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Automatically add token to authorization header if exists in localStorage
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('turfgamie_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor for unified error parsing
api.interceptors.response.use(
  (response) => response,
  (error) => {
    // If the token is invalid/expired, clear it and redirect to login
    if (error.response && error.response.status === 401) {
      if (localStorage.getItem('turfgamie_token')) {
        localStorage.removeItem('turfgamie_token');
        localStorage.removeItem('turfgamie_user');
        // Let component state catch this or trigger page reload
        window.location.href = '/';
      }
    }
    return Promise.reject(error);
  }
);

export default api;
