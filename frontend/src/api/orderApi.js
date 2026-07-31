import api from './axios';

export const createOrder = (data) => api.post('/orders', data).then((res) => res.data);
export const fetchMyOrders = () => api.get('/orders/myorders').then((res) => res.data);
export const fetchOrderById = (id) => api.get(`/orders/${id}`).then((res) => res.data);
export const cancelOrder = (id, reason) => api.put(`/orders/${id}/cancel`, { reason }).then((res) => res.data);

// ---- Admin-only ----
export const fetchAllOrders = (params = {}) => api.get('/orders', { params }).then((res) => res.data);
export const updateOrderStatus = (id, data) => api.put(`/orders/${id}/status`, data).then((res) => res.data);

