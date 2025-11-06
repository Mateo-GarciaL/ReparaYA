import api from './api';

export const serviceService = {
  async list(params) {
    const response = await api.get('/services', { params });
    return response.data;
  },

  async search(query, params) {
    const response = await api.get('/services/search', { params: { q: query, ...params } });
    return response.data;
  },

  async getById(id) {
    const response = await api.get(`/services/${id}`);
    return response.data;
  },

  async create(data) {
    const response = await api.post('/services', data);
    return response.data;
  },

  async update(id, data) {
    const response = await api.patch(`/services/${id}`, data);
    return response.data;
  },

  async updateSchedule(id, schedule) {
    const response = await api.post(`/services/${id}/schedule`, { schedule });
    return response.data;
  }
};
