import api from './axios';

export const submitContactMessage = (data) => api.post('/contact', data).then((res) => res.data);

// ---- Admin-only ----
export const fetchContactMessages = () => api.get('/contact').then((res) => res.data);
export const updateContactStatus = (id, status) => api.put(`/contact/${id}`, { status }).then((res) => res.data);
export const deleteContactMessage = (id) => api.delete(`/contact/${id}`).then((res) => res.data);

