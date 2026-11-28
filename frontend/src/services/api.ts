import axios from 'axios';

export const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api/v1';

export const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Interceptor to automatically attach JWT token for admin endpoints
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('nsr_admin_token');
  if (token && config.headers) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Public Portfolio API functions
export const PortfolioAPI = {
  getProfile: () => api.get('/profile').then((r) => r.data.data),
  getProjects: (params?: { category?: string; featured?: boolean; search?: string }) =>
    api.get('/projects', { params }).then((r) => r.data.data),
  getProjectDetails: (idOrSlug: string) => api.get(`/projects/${idOrSlug}`).then((r) => r.data.data),
  getSkills: (grouped = false) => api.get('/skills', { params: { grouped } }).then((r) => r.data.data),
  getExperience: () => api.get('/experience').then((r) => r.data.data),
  getEducation: () => api.get('/education').then((r) => r.data.data),
  getCertifications: () => api.get('/certifications').then((r) => r.data.data),
  getAchievements: (category?: string) => api.get('/achievements', { params: { category } }).then((r) => r.data.data),
  sendMessage: (payload: { senderName: string; senderEmail: string; subject: string; message: string }) =>
    api.post('/messages', payload).then((r) => r.data),
};
