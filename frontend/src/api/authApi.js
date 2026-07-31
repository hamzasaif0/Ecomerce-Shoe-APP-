import api from './axios';

export const registerUser = (data) => api.post('/auth/register', data).then((res) => res.data);
export const loginUser = (data) => api.post('/auth/login', data).then((res) => res.data);
export const logoutUser = () => api.post('/auth/logout').then((res) => res.data);
export const getCurrentUser = () => api.get('/auth/me').then((res) => res.data);
export const forgotPassword = (email) => api.post('/auth/forgot-password', { email }).then((res) => res.data);
export const resetPassword = (token, password) =>
  api.put(`/auth/reset-password/${token}`, { password }).then((res) => res.data);
