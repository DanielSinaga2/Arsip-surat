<template>
  <div class="min-h-screen flex app-gradient">
    <div class="flex-1 flex flex-col bg-slate-50/90">
      <header
        class="h-16 flex items-center justify-between px-6 shadow-md bg-white/80 backdrop-blur-md"
      >
        <h1 class="text-lg font-semibold text-slate-800">
          Sistem Arsip Surat
        </h1>
        <div class="flex items-center gap-4">
          <span v-if="auth.user" class="text-sm text-slate-600">
            {{ auth.user.name }} ({{ auth.user.role }})
          </span>
          <button
            v-if="auth.user"
            @click="handleLogout"
            class="px-3 py-1 rounded-full text-sm font-semibold text-white bg-red-500 hover:bg-red-600 transition"
          >
            Logout
          </button>
        </div>
      </header>

      <main class="flex-1 flex">
        <aside
          v-if="auth.token"
          class="hidden md:block w-60 bg-white border-r border-slate-200 p-4 space-y-2"
        >
          <RouterLink
            v-for="item in menu"
            :key="item.name"
            :to="item.to"
            class="flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium text-slate-600 hover:bg-blue-50 hover:text-blue-700"
            active-class="bg-blue-100 text-blue-700"
          >
            {{ item.label }}
          </RouterLink>
        </aside>

        <section class="flex-1 p-4 md:p-6 overflow-auto">
          <RouterView />
        </section>
      </main>
    </div>
  </div>
</template>

<script setup>
import { onMounted, computed } from 'vue';
import { useRouter, RouterLink, RouterView } from 'vue-router';
import { useAuthStore } from './stores/auth';
import { useToast } from 'vue-toastification';

const auth = useAuthStore();
const router = useRouter();
const toast = useToast();

const menu = computed(() => [
  { name: 'dashboard', label: 'Dashboard', to: { name: 'dashboard' } },
  { name: 'surat-masuk', label: 'Surat Masuk', to: { name: 'surat-masuk' } },
  { name: 'surat-keluar', label: 'Surat Keluar', to: { name: 'surat-keluar' } },
]);

onMounted(() => {
  if (auth.token) auth.fetchMe().catch(() => auth.logout());
});

const handleLogout = async () => {
  try {
    // Kalau mau panggil /auth/logout backend, bisa di sini pakai api.post('/auth/logout')
    auth.logout();
    toast.success('Logout berhasil');
    router.push({ name: 'login' });
  } catch {
    auth.logout();
    router.push({ name: 'login' });
  }
};
</script>
