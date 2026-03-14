import axios from 'axios';
import { useAuthStore } from '../store';

const api = axios.create({
  baseURL: 'http://localhost:8081', // auth-service base
});

api.interceptors.request.use(config => {
  const store = useAuthStore();
  if (store.token) config.headers.Authorization = `Bearer ${store.token}`;
  return config;
});

export default api;