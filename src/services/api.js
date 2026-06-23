import axios from 'axios';

/**
 * Core Axios instance for API communication.
 * Allows setting default headers, interceptors for auth, and centralized error handling.
 */
const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || '/api', // internal Next.js API
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor for adding tokens (placeholder)
api.interceptors.request.use(
  (config) => {
    // const token = localStorage.getItem('token');
    // if (token) {
    //   config.headers.Authorization = `Bearer ${token}`;
    // }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor for handling common errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    // Handle 401, 403, 500 etc. globally here if needed
    console.error('API Error:', error?.response?.status, error?.message);
    return Promise.reject(error);
  }
);

export default api;
