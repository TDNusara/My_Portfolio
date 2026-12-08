import axios from 'axios';

function resolveApiBaseUrl(): string {
  const raw = (import.meta.env.VITE_API_URL || '').trim().replace(/\/+$/, '');
  if (!raw) return 'http://localhost:5000/api/v1';
  if (/\/api\/v\d+$/i.test(raw)) return raw;
  if (/\/api$/i.test(raw)) return `${raw}/v1`;
  return `${raw}/api/v1`;
}

export const API_BASE_URL = resolveApiBaseUrl();

export const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 45000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Interceptor to attach JWT token for admin endpoints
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

// Admin Authentication API
export const AuthAPI = {
  login: (credentials: { usernameOrEmail: string; password: string }) =>
    api.post('/auth/login', credentials).then((r) => r.data),
  getMe: () => api.get('/auth/me').then((r) => r.data.data),
  updatePassword: (payload: { currentPassword: string; newPassword: string }) =>
    api.put('/auth/password', payload).then((r) => r.data),
};

// Admin Management APIs
export const AdminAPI = {
  getStats: () => api.get('/admin/stats').then((r) => r.data.data),

  // Profile Management
  updateProfile: (data: any) => api.put('/profile', data).then((r) => r.data.data),

  // Project Management
  createProject: (data: any) => api.post('/projects', data).then((r) => r.data.data),
  updateProject: (id: string, data: any) => api.put(`/projects/${id}`, data).then((r) => r.data.data),
  deleteProject: (id: string) => api.delete(`/projects/${id}`).then((r) => r.data),

  // Skills Management
  createSkill: (data: any) => api.post('/skills', data).then((r) => r.data.data),
  updateSkill: (id: string, data: any) => api.put(`/skills/${id}`, data).then((r) => r.data.data),
  deleteSkill: (id: string) => api.delete(`/skills/${id}`).then((r) => r.data),

  // Experience Management
  createExperience: (data: any) => api.post('/experience', data).then((r) => r.data.data),
  updateExperience: (id: string, data: any) => api.put(`/experience/${id}`, data).then((r) => r.data.data),
  deleteExperience: (id: string) => api.delete(`/experience/${id}`).then((r) => r.data),

  // Education Management
  createEducation: (data: any) => api.post('/education', data).then((r) => r.data.data),
  updateEducation: (id: string, data: any) => api.put(`/education/${id}`, data).then((r) => r.data.data),
  deleteEducation: (id: string) => api.delete(`/education/${id}`).then((r) => r.data),

  // Certifications Management
  createCertification: (data: any) => api.post('/certifications', data).then((r) => r.data.data),
  updateCertification: (id: string, data: any) => api.put(`/certifications/${id}`, data).then((r) => r.data.data),
  deleteCertification: (id: string) => api.delete(`/certifications/${id}`).then((r) => r.data),

  // Achievements Management
  createAchievement: (data: any) => api.post('/achievements', data).then((r) => r.data.data),
  updateAchievement: (id: string, data: any) => api.put(`/achievements/${id}`, data).then((r) => r.data.data),
  deleteAchievement: (id: string) => api.delete(`/achievements/${id}`).then((r) => r.data),

  // Messages Management
  getMessages: (params?: { isRead?: boolean }) => api.get('/messages', { params }).then((r) => r.data.data),
  markMessageRead: (id: string, isRead: boolean) => api.patch(`/messages/${id}/read`, { isRead }).then((r) => r.data.data),
  deleteMessage: (id: string) => api.delete(`/messages/${id}`).then((r) => r.data),

  // Media File Upload
  uploadImage: (file: File) => {
    const formData = new FormData();
    formData.append('image', file);
    return api
      .post('/upload', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      })
      .then((r) => r.data.data);
  },
};
