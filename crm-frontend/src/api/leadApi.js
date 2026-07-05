import api from './axios';

export const leadApi = {
  getAll: (params = {}) => api.get('/leads', { params }).then((res) => res.data),
  getById: (id) => api.get(`/leads/${id}`).then((res) => res.data),
  create: (data) => api.post('/leads', data).then((res) => res.data),
  update: (id, data) => api.put(`/leads/${id}`, data).then((res) => res.data),
  delete: (id) => api.delete(`/leads/${id}`).then((res) => res.data),
  convertToCustomer: (id) => api.post(`/leads/${id}/convert`).then((res) => res.data),
};
