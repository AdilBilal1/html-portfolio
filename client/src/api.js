import axios from 'axios';

// In dev, Vite proxies /api -> http://localhost:5000
// In production you can set VITE_API_URL to your deployed API base URL.
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '/api',
});

// Attach JWT for admin routes automatically
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('portfolio_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export default api;
