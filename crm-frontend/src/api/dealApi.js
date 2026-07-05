import api from './axios';

export const dealApi = {
  getAll: (params = {}) => api.get('/deals', { params }).then((res) => res.data),
  getById: (id) => api.get(`/deals/${id}`).then((res) => res.data),
  create: (data) => api.post('/deals', data).then((res) => res.data),
  update: (id, data) => api.put(`/deals/${id}`, data).then((res) => res.data),
  delete: (id) => api.delete(`/deals/${id}`).then((res) => res.data),
};
