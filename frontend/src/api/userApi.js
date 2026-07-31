import api from './axios';

export const fetchProfile = () => api.get('/users/profile').then((res) => res.data);
export const updateProfile = (data) => api.put('/users/profile', data).then((res) => res.data);

export const fetchWishlist = () => api.get('/users/wishlist').then((res) => res.data);
export const addToWishlist = (productId) => api.post(`/users/wishlist/${productId}`).then((res) => res.data);
export const removeFromWishlist = (productId) => api.delete(`/users/wishlist/${productId}`).then((res) => res.data);

// ---- Admin-only ----
export const fetchAllUsers = (params = {}) => api.get('/users', { params }).then((res) => res.data);
export const fetchUserById = (id) => api.get(`/users/${id}`).then((res) => res.data);
export const updateUser = (id, data) => api.put(`/users/${id}`, data).then((res) => res.data);
export const deleteUser = (id) => api.delete(`/users/${id}`).then((res) => res.data);
