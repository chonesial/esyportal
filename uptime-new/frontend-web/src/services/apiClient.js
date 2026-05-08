import axios from 'axios';
import { useAuthStore } from '../context/store.js';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const apiClient = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add token
apiClient.interceptors.request.use(
  (config) => {
    const { accessToken } = useAuthStore.getState();
    if (accessToken) {
      config.headers.Authorization = `Bearer ${accessToken}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor to handle token refresh
apiClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;
    const { refreshToken, setTokens, logout } = useAuthStore.getState();

    if (error.response?.status === 401 && !originalRequest._retry && refreshToken) {
      originalRequest._retry = true;

      try {
        const response = await axios.post(`${API_URL}/auth/refresh-token`, {
          refreshToken,
        });

        const { accessToken, refreshToken: newRefreshToken } = response.data.data;
        setTokens(accessToken, newRefreshToken);

        originalRequest.headers.Authorization = `Bearer ${accessToken}`;
        return apiClient(originalRequest);
      } catch (refreshError) {
        logout();
        return Promise.reject(refreshError);
      }
    }

    return Promise.reject(error);
  }
);

// Auth Services
export const authService = {
  register: (data) => apiClient.post('/auth/register', data),
  login: (email, password) => apiClient.post('/auth/login', { email, password }),
  logout: () => apiClient.post('/auth/logout'),
  getCurrentUser: () => apiClient.get('/auth/me'),
};

// Content Services
export const contentService = {
  getContents: (page = 1, limit = 10) =>
    apiClient.get('/content', { params: { page, limit } }),
  getContentById: (id) => apiClient.get(`/content/${id}`),
  createContent: (data) => apiClient.post('/content', data),
  updateContent: (id, data) => apiClient.put(`/content/${id}`, data),
  deleteContent: (id) => apiClient.delete(`/content/${id}`),
  addComment: (id, text) => apiClient.post(`/content/${id}/comments`, { text }),
  likeContent: (id) => apiClient.post(`/content/${id}/like`),
};

// Subscription Services
export const subscriptionService = {
  getSubscriptions: () => apiClient.get('/subscriptions/my-subscriptions'),
  getCreatorSubscribers: () => apiClient.get('/subscriptions/subscribers'),
  cancelSubscription: (subscriptionId) =>
    apiClient.post(`/subscriptions/${subscriptionId}/cancel`),
};

// Payment Services
export const paymentService = {
  createCheckoutSession: (data) =>
    apiClient.post('/payments/create-checkout-session', data),
  getPaymentHistory: () => apiClient.get('/payments/history'),
};

export default apiClient;
