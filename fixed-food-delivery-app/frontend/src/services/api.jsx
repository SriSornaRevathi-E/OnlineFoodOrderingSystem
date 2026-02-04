import axios from 'axios';

const API_BASE_URL = 'http://localhost:8080/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Auth APIs
export const signup = (data) => api.post('/auth/signup', data);
export const login = (data) => api.post('/auth/login', data);

// Customer APIs
export const getAllFoodItems = () => api.get('/customer/food');
export const getFoodItemsByCategory = (category) => api.get(`/customer/food/category/${category}`);
export const createOrder = (data) => api.post('/customer/order', data);
export const getUserOrders = () => api.get('/customer/orders');

// Owner APIs
export const addFoodItem = (data) => api.post('/owner/food', data);
export const deleteFoodItem = (id) => api.delete(`/owner/food/${id}`);
export const getOwnerFoodItems = () => api.get('/owner/food');
export const getAllOrders = () => api.get('/owner/orders');
export const getAllUsers = () => api.get('/owner/users');
export const getOwnerStats = () => api.get('/owner/stats');

export default api;
