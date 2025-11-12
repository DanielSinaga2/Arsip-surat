import { defineStore } from 'pinia';
import api from '../api/axios';

export const useAuthStore = defineStore('auth', {
  state: () => ({
    user: null,
    token: localStorage.getItem('token') || null,
  }),
  actions: {
    async login(email, password) {
      const res = await api.post('/auth/login', { email, password });
      this.user = res.data.user;
      this.token = res.data.token;
      localStorage.setItem('token', this.token);
    },
    async fetchMe() {
      if (!this.token) return;
      const res = await api.get('/auth/me');
      this.user = res.data;
    },
    logout() {
      this.user = null;
      this.token = null;
      localStorage.removeItem('token');
    },
  },
});
