<template>
  <div class="flex items-center justify-center min-h-[calc(100vh-4rem)]">
    <div
      class="w-full max-w-md bg-white shadow-xl rounded-2xl p-6 md:p-8 space-y-4"
    >
      <h2 class="text-xl font-semibold text-slate-800 text-center">
        Login Sistem Arsip Surat
      </h2>
      <p class="text-sm text-slate-500 text-center">
        Gunakan akun admin/pegawai untuk mengelola arsip surat.
      </p>

      <form @submit.prevent="submit" class="space-y-4">
        <div>
          <label class="block text-sm font-medium text-slate-700 mb-1">
            Email
          </label>
          <input
            v-model="email"
            type="email"
            class="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="admin@arsip.test"
          />
          <p v-if="errors.email" class="text-xs text-red-500 mt-1">
            {{ errors.email }}
          </p>
        </div>

        <div>
          <label class="block text-sm font-medium text-slate-700 mb-1">
            Password
          </label>
          <input
            v-model="password"
            type="password"
            class="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="password"
          />
          <p v-if="errors.password" class="text-xs text-red-500 mt-1">
            {{ errors.password }}
          </p>
        </div>

        <button
          :disabled="loading"
          class="w-full py-2 rounded-lg text-sm font-semibold text-white bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 disabled:opacity-60"
        >
          <span v-if="!loading">Masuk</span>
          <span v-else>Mengautentikasi...</span>
        </button>
      </form>

      <p class="text-xs text-slate-400 text-center">
        Demo: email <span class="font-mono">admin@arsip.test</span>, password
        <span class="font-mono">password</span>
      </p>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { useToast } from 'vue-toastification';
import { useAuthStore } from '../stores/auth';

const email = ref('admin@arsip.test');
const password = ref('password');
const errors = ref({});
const loading = ref(false);

const auth = useAuthStore();
const router = useRouter();
const toast = useToast();

const validate = () => {
  const e = {};
  if (!email.value) e.email = 'Email wajib diisi';
  if (!password.value) e.password = 'Password wajib diisi';
  errors.value = e;
  return Object.keys(e).length === 0;
};

const submit = async () => {
  if (!validate()) return;
  loading.value = true;
  try {
    await auth.login(email.value, password.value);
    await auth.fetchMe();
    toast.success('Login berhasil');
    router.push({ name: 'dashboard' });
  } catch (err) {
    toast.error(
      err.response?.data?.message || 'Email atau password salah'
    );
  } finally {
    loading.value = false;
  }
};
</script>
