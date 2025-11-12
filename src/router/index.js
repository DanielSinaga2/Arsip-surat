import { createRouter, createWebHistory } from 'vue-router';
import LoginView from '../views/LoginView.vue';
import DashboardView from '../views/DashboardView.vue';
import SuratMasukView from '../views/SuratMasukView.vue';
import SuratKeluarView from '../views/SuratKeluarView.vue';

const routes = [
  { path: '/login', name: 'login', component: LoginView },
  { path: '/', name: 'dashboard', component: DashboardView, meta: { requiresAuth: true } },
  { path: '/surat-masuk', name: 'surat-masuk', component: SuratMasukView, meta: { requiresAuth: true } },
  { path: '/surat-keluar', name: 'surat-keluar', component: SuratKeluarView, meta: { requiresAuth: true } },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

router.beforeEach((to, from, next) => {
  const token = localStorage.getItem('token');

  if (to.meta.requiresAuth && !token) {
    return next({ name: 'login' });
  }

  if (to.name === 'login' && token) {
    return next({ name: 'dashboard' });
  }

  next();
});

export default router;
