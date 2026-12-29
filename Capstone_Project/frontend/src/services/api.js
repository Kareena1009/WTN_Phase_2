import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('eventflow_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401 && !window.location.pathname.includes('/login')) {
      const token = localStorage.getItem('eventflow_token');
      if (token) {
        localStorage.removeItem('eventflow_token');
        localStorage.removeItem('eventflow_user');
      }
    }
    return Promise.reject(error);
  }
);

export const extractError = (err, fallback = 'Something went wrong. Please try again.') =>
  err?.response?.data?.message || err?.message || fallback;

export const authApi = {
  register: (data) => api.post('/auth/register', data),
  login: (data) => api.post('/auth/login', data),
  logout: () => api.post('/auth/logout'),
  me: () => api.get('/auth/me'),
  updateProfile: (data) => api.put('/auth/profile', data),
  changePassword: (data) => api.put('/auth/change-password', data),
};

export const organizerApi = {
  getMe: () => api.get('/organizers/me'),
  updateMe: (data) => api.put('/organizers/me', data),
};

export const categoryApi = {
  getAll: () => api.get('/categories'),
  create: (data) => api.post('/categories', data),
  update: (id, data) => api.put(`/categories/${id}`, data),
  remove: (id) => api.delete(`/categories/${id}`),
};

export const eventApi = {
  search: (params) => api.get('/events', { params }),
  getById: (id) => api.get(`/events/${id}`),
  getMine: () => api.get('/events/organizer/mine'),
  create: (data) => api.post('/events', data),
  update: (id, data) => api.put(`/events/${id}`, data),
  remove: (id) => api.delete(`/events/${id}`),
};

export const bookingApi = {
  create: (data) => api.post('/bookings', data),
  getMy: () => api.get('/bookings/my'),
  getOrganizer: () => api.get('/bookings/organizer'),
  getById: (id) => api.get(`/bookings/${id}`),
  getTickets: (id) => api.get(`/bookings/${id}/tickets`),
  cancel: (id) => api.post(`/bookings/${id}/cancel`),
};

export const ticketApi = {
  getMy: () => api.get('/tickets/my'),
  getById: (id) => api.get(`/tickets/${id}`),
  downloadPdf: async (ticketId, ticketCode) => {
    const response = await api.get(`/tickets/${ticketId}/pdf`, { responseType: 'blob' });
    const url = window.URL.createObjectURL(new Blob([response.data], { type: 'application/pdf' }));
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `EventFlow-${ticketCode}.pdf`);
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.URL.revokeObjectURL(url);
  },
};

export const paymentApi = {
  process: (data) => api.post('/payments/process', data),
  getByBooking: (bookingId) => api.get(`/payments/booking/${bookingId}`),
};

export const checkInApi = {
  validate: (data) => api.post('/checkin/validate', data),
  confirm: (data) => api.post('/checkin/confirm', data),
  getLogs: (eventId) => api.get('/checkin/logs', { params: eventId ? { eventId } : {} }),
};

export const notificationApi = {
  getAll: () => api.get('/notifications'),
  unreadCount: () => api.get('/notifications/unread-count'),
  markRead: (id) => api.put(`/notifications/${id}/read`),
  markAllRead: () => api.put('/notifications/read-all'),
};

export const reportApi = {
  publicStats: () => api.get('/reports/public-stats'),
  organizerSummary: () => api.get('/reports/organizer/summary'),
};

export default api;
