import axios from 'axios';

// ✅ Konfigurasi utama axios
const api = axios.create({
  baseURL: 'http://127.0.0.1:8000/api',
  timeout: 10000,
  headers: {
    Accept: 'application/json',
  },
});

// ✅ Tambah token Bearer otomatis dari localStorage
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    // Tambahan penting untuk backend Sanctum
    config.withCredentials = false; // ⛔ tidak kirim cookie, karena pakai Bearer token
    return config;
  },
  (error) => Promise.reject(error)
);

// ✅ Tangani error respons
api.interceptors.response.use(
  (response) => response,
  (error) => {
    // Jika token invalid atau kadaluarsa
    if (error.response?.status === 401) {
      console.warn('⚠️ Token tidak valid atau kedaluwarsa. Redirect ke login.');
      localStorage.removeItem('token');
      window.location.href = '/login';
    }

    // Jika akses ditolak (misal role atau auth)
    if (error.response?.status === 403) {
      console.warn('🚫 Akses ditolak (403 Forbidden).');
    }

    // Jika server error
    if (error.response?.status >= 500) {
      console.error('💥 Terjadi kesalahan di server:', error.response.data);
    }

    return Promise.reject(error);
  }
);

export default api;
