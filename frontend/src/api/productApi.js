import api from './axios';

export const fetchProducts = (params = {}) => api.get('/products', { params }).then((res) => res.data);
export const fetchProductById = (id) => api.get(`/products/${id}`).then((res) => res.data);
export const fetchStyles = () => api.get('/products/meta/styles').then((res) => res.data);
export const fetchFeaturedProducts = () => api.get('/products/meta/featured').then((res) => res.data);
export const submitProductReview = (productId, data) =>
  api.post(`/products/${productId}/reviews`, data).then((res) => res.data);

// ---- Admin-only ----
export const createProduct = (data) => api.post('/products', data).then((res) => res.data);
export const updateProduct = (id, data) => api.put(`/products/${id}`, data).then((res) => res.data);
export const deleteProduct = (id) => api.delete(`/products/${id}`).then((res) => res.data);

