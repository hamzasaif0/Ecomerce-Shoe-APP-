import api from './axios';

export const fetchCart = () => api.get('/cart').then((res) => res.data);
export const addToCart = (productId, size, quantity = 1) =>
  api.post('/cart/add', { productId, size, quantity }).then((res) => res.data);
export const updateCartItem = (itemId, quantity) =>
  api.put('/cart/update', { itemId, quantity }).then((res) => res.data);
export const removeCartItem = (itemId) => api.delete(`/cart/remove/${itemId}`).then((res) => res.data);
export const clearCart = () => api.delete('/cart/clear').then((res) => res.data);
