<template>
  <div class="space-y-4">
    <h2 class="text-xl font-semibold text-slate-800">Dashboard</h2>

    <div class="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
      <div
        class="bg-white rounded-xl shadow-sm p-4 border border-slate-100 flex flex-col justify-between"
      >
        <div class="text-sm text-slate-500 mb-2">Total Surat Masuk ({{ year }})</div>
        <div class="text-3xl font-bold text-blue-600">
          {{ totalMasuk }}
        </div>
      </div>

      <div
        class="bg-white rounded-xl shadow-sm p-4 border border-slate-100 flex flex-col justify-between"
      >
        <div class="text-sm text-slate-500 mb-2">Total Surat Keluar ({{ year }})</div>
        <div class="text-3xl font-bold text-indigo-600">
          {{ totalKeluar }}
        </div>
      </div>
    </div>

    <div class="bg-white rounded-xl shadow-sm border border-slate-100 p-4">
      <h3 class="text-sm font-semibold text-slate-700 mb-3">
        Ringkasan Bulanan
      </h3>
      <div class="overflow-x-auto">
        <table class="min-w-full text-sm">
          <thead>
            <tr class="bg-slate-50 text-slate-600">
              <th class="px-3 py-2 text-left">Bulan</th>
              <th class="px-3 py-2 text-right">Surat Masuk</th>
              <th class="px-3 py-2 text-right">Surat Keluar</th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="(bulan, index) in bulanList"
              :key="index"
              class="border-t border-slate-100"
            >
              <td class="px-3 py-2">{{ bulan }}</td>
              <td class="px-3 py-2 text-right">
                {{ masuk[index] }}
              </td>
              <td class="px-3 py-2 text-right">
                {{ keluar[index] }}
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<script setup>
import { onMounted, ref, computed } from 'vue';
import api from '../api/axios';
import { useToast } from 'vue-toastification';

const toast = useToast();

const year = ref(null);
const masuk = ref(Array(12).fill(0));
const keluar = ref(Array(12).fill(0));

const bulanList = [
  'Jan','Feb','Mar','Apr','Mei','Jun','Jul','Agu','Sep','Okt','Nov','Des'
];

const totalMasuk = computed(() => masuk.value.reduce((a, b) => a + b, 0));
const totalKeluar = computed(() => keluar.value.reduce((a, b) => a + b, 0));

onMounted(async () => {
  try {
    const res = await api.get('/dashboard/summary');
    year.value = res.data.year;
    masuk.value = res.data.surat_masuk;
    keluar.value = res.data.surat_keluar;
  } catch (err) {
    toast.error('Gagal memuat ringkasan dashboard');
  }
});
</script>
