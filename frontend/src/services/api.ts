import axios, { AxiosError } from 'axios';
import type { AxiosRequestConfig } from 'axios';
import { toast } from 'react-hot-toast';

const API = axios.create({
  baseURL: '/api',
  withCredentials: true,
  timeout: 10_000,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
});

// Request Interceptor
API.interceptors.request.use(cfg => {
  // Example: attach JWT if implemented
  // const token = localStorage.getItem('accessToken');
  // if (token) cfg.headers.Authorization = `Bearer ${token}`;
  return cfg;
});

// Response Interceptor
API.interceptors.response.use(
  res => res,
  (err: AxiosError) => {
    const status = err.response?.status;

    if (status === 401) {
      // Optional: Redirect to login or clear session
      // handleUnauthorised();
    }

    const message =
      (err.response?.data as any)?.message || 'Network error. Please try again.';

    toast.error(message); // Unified toast error feedback

    return Promise.reject(err);
  },
);

// Typed API helpers
export interface ApiResponse<T> {
  data: T;
  message?: string;
}

export const apiGet = <T>(url: string, cfg?: AxiosRequestConfig) =>
  API.get<ApiResponse<T>>(url, cfg).then(res => res.data);

export default API;