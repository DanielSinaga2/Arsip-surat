<template>
  <div class="space-y-4">
    <div class="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
      <h2 class="text-xl font-semibold text-slate-800">Surat Masuk</h2>
      <button
        @click="openForm()"
        class="px-4 py-2 rounded-lg text-sm font-semibold text-white bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700"
      >
        + Tambah Surat Masuk
      </button>
    </div>

    <!-- Filter / Search -->
    <div
      class="bg-white rounded-xl shadow-sm border border-slate-100 p-3 md:p-4 flex flex-col md:flex-row gap-3 md:items-end"
    >
      <div class="flex-1">
        <label class="block text-xs font-medium text-slate-600 mb-1">
          Cari (Nomor / Pengirim / Perihal)
        </label>
        <input
          v-model="filters.search"
          type="text"
          class="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Mis: SM-001, Dinas Pendidikan..."
        />
      </div>
      <div>
        <label class="block text-xs font-medium text-slate-600 mb-1">
          Tanggal Surat
        </label>
        <input
          v-model="filters.tanggal"
          type="date"
          class="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>
      <button
        @click="getData"
        class="px-4 py-2 rounded-lg text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700"
      >
        Filter
      </button>
    </div>

    <!-- Table -->
    <div class="bg-white rounded-xl shadow-sm border border-slate-100 overflow-x-auto">
      <table class="min-w-full text-sm">
        <thead>
          <tr class="bg-slate-50 text-slate-600">
            <th class="px-3 py-2 text-left">Nomor</th>
            <th class="px-3 py-2 text-left">Pengirim</th>
            <th class="px-3 py-2 text-left">Perihal</th>
            <th class="px-3 py-2 text-left">Tgl Surat</th>
            <th class="px-3 py-2 text-left">Tgl Terima</th>
            <th class="px-3 py-2 text-left">File</th>
            <th class="px-3 py-2 text-right">Aksi</th>
          </tr>
        </thead>
        <tbody>
          <tr v-if="loading">
            <td class="px-3 py-4 text-center text-slate-500" colspan="7">
              Memuat data...
            </td>
          </tr>
          <tr v-else-if="items.length === 0">
            <td class="px-3 py-4 text-center text-slate-500" colspan="7">
              Belum ada surat.
            </td>
          </tr>
          <tr
            v-for="item in items"
            :key="item.id"
            class="border-t border-slate-100 hover:bg-slate-50"
          >
            <td class="px-3 py-2">{{ item.nomor_surat }}</td>
            <td class="px-3 py-2">{{ item.pengirim }}</td>
            <td class="px-3 py-2">{{ item.perihal }}</td>
            <td class="px-3 py-2">{{ item.tanggal_surat }}</td>
            <td class="px-3 py-2">{{ item.tanggal_terima || '-' }}</td>
            <td class="px-3 py-2">
              <a
                v-if="item.file_path"
                :href="fileUrl(item.file_path)"
                target="_blank"
                class="text-blue-600 hover:underline"
              >
                PDF
              </a>
              <span v-else class="text-xs text-slate-400">-</span>
            </td>
            <td class="px-3 py-2 text-right space-x-2">
              <button
                @click="openForm(item)"
                class="px-2 py-1 text-xs rounded-lg bg-blue-50 text-blue-700"
              >
                Edit
              </button>
              <button
                @click="confirmDelete(item)"
                class="px-2 py-1 text-xs rounded-lg bg-red-50 text-red-600"
              >
                Hapus
              </button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- Modal Form -->
    <div v-if="showForm" class="fixed inset-0 flex items-center justify-center bg-black/40 z-50">
      <div class="w-full max-w-lg bg-white rounded-2xl shadow-xl p-5 md:p-6 space-y-4">
        <div class="flex items-center justify-between">
          <h3 class="text-lg font-semibold text-slate-800">
            {{ form.id ? 'Edit Surat Masuk' : 'Tambah Surat Masuk' }}
          </h3>
          <button @click="closeForm" class="text-slate-400 hover:text-slate-600">
            ✕
          </button>
        </div>

        <form @submit.prevent="submitForm" class="space-y-3 max-h-[70vh] overflow-y-auto">
          <div class="grid md:grid-cols-2 gap-3">
            <div>
              <label class="block text-xs font-medium text-slate-600 mb-1">Nomor Surat</label>
              <input
                v-model="form.nomor_surat"
                type="text"
                class="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500"
              />
              <p v-if="errs.nomor_surat" class="text-xs text-red-500">
                {{ errs.nomor_surat }}
              </p>
            </div>
            <div>
              <label class="block text-xs font-medium text-slate-600 mb-1">Pengirim</label>
              <input
                v-model="form.pengirim"
                type="text"
                class="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500"
              />
              <p v-if="errs.pengirim" class="text-xs text-red-500">
                {{ errs.pengirim }}
              </p>
            </div>
          </div>

          <div>
            <label class="block text-xs font-medium text-slate-600 mb-1">Perihal</label>
            <input
              v-model="form.perihal"
              type="text"
              class="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500"
            />
            <p v-if="errs.perihal" class="text-xs text-red-500">
              {{ errs.perihal }}
            </p>
          </div>

          <div class="grid md:grid-cols-3 gap-3">
            <div>
              <label class="block text-xs font-medium text-slate-600 mb-1">Tanggal Surat</label>
              <input
                v-model="form.tanggal_surat"
                type="date"
                class="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500"
              />
              <p v-if="errs.tanggal_surat" class="text-xs text-red-500">
                {{ errs.tanggal_surat }}
              </p>
            </div>
            <div>
              <label class="block text-xs font-medium text-slate-600 mb-1">Tanggal Terima</label>
              <input
                v-model="form.tanggal_terima"
                type="date"
                class="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label class="block text-xs font-medium text-slate-600 mb-1">Kategori</label>
              <input
                v-model="form.kategori"
                type="text"
                class="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          <div>
            <label class="block text-xs font-medium text-slate-600 mb-1">File PDF (opsional)</label>
            <input
              ref="fileInput"
              type="file"
              accept="application/pdf"
              class="w-full text-xs"
            />
            <p v-if="errs.file" class="text-xs text-red-500">
              {{ errs.file }}
            </p>
          </div>

          <div class="flex justify-end gap-2 pt-2">
            <button
              type="button"
              @click="closeForm"
              class="px-4 py-2 rounded-lg text-sm text-slate-600 bg-slate-100 hover:bg-slate-200"
            >
              Batal
            </button>
            <button
              type="submit"
              :disabled="saving"
              class="px-4 py-2 rounded-lg text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 disabled:opacity-60"
            >
              <span v-if="!saving">Simpan</span>
              <span v-else>Menyimpan...</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue';
import api from '../api/axios';
import { useToast } from 'vue-toastification';

const toast = useToast();

const items = ref([]);
const loading = ref(false);
const saving = ref(false);

const filters = reactive({
  search: '',
  tanggal: '',
});

const showForm = ref(false);
const form = reactive({
  id: null,
  nomor_surat: '',
  pengirim: '',
  perihal: '',
  tanggal_surat: '',
  tanggal_terima: '',
  kategori: '',
});
const errs = reactive({});
const fileInput = ref(null);

const getData = async () => {
  loading.value = true;
  try {
    const res = await api.get('/surat-masuk', {
      params: {
        search: filters.search,
        tanggal: filters.tanggal,
      },
    });
    // Kalau backend pakai paginate:
    items.value = res.data.data || res.data;
  } catch {
    toast.error('Gagal memuat surat masuk');
  } finally {
    loading.value = false;
  }
};

const openForm = (item = null) => {
  errs.nomor_surat = errs.pengirim = errs.perihal = errs.tanggal_surat = errs.file = '';
  if (fileInput.value) fileInput.value.value = '';

  if (item) {
    Object.assign(form, {
      id: item.id,
      nomor_surat: item.nomor_surat,
      pengirim: item.pengirim,
      perihal: item.perihal,
      tanggal_surat: item.tanggal_surat,
      tanggal_terima: item.tanggal_terima,
      kategori: item.kategori,
    });
  } else {
    Object.assign(form, {
      id: null,
      nomor_surat: '',
      pengirim: '',
      perihal: '',
      tanggal_surat: '',
      tanggal_terima: '',
      kategori: '',
    });
  }
  showForm.value = true;
};

const closeForm = () => {
  showForm.value = false;
};

const validateForm = () => {
  let ok = true;
  errs.nomor_surat = errs.pengirim = errs.perihal = errs.tanggal_surat = '';
  if (!form.nomor_surat) {
    errs.nomor_surat = 'Nomor surat wajib diisi';
    ok = false;
  }
  if (!form.pengirim) {
    errs.pengirim = 'Pengirim wajib diisi';
    ok = false;
  }
  if (!form.perihal) {
    errs.perihal = 'Perihal wajib diisi';
    ok = false;
  }
  if (!form.tanggal_surat) {
    errs.tanggal_surat = 'Tanggal surat wajib diisi';
    ok = false;
  }
  return ok;
};

const submitForm = async () => {
  if (!validateForm()) return;

  saving.value = true;
  try {
    const fd = new FormData();
    fd.append('nomor_surat', form.nomor_surat);
    fd.append('pengirim', form.pengirim);
    fd.append('perihal', form.perihal);
    fd.append('tanggal_surat', form.tanggal_surat);
    if (form.tanggal_terima) fd.append('tanggal_terima', form.tanggal_terima);
    if (form.kategori) fd.append('kategori', form.kategori);

    if (fileInput.value?.files[0]) {
      fd.append('file', fileInput.value.files[0]);
    }

    if (form.id) {
      await api.post(`/surat-masuk/${form.id}?_method=PUT`, fd, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      toast.success('Surat berhasil diperbarui');
    } else {
      await api.post('/surat-masuk', fd, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      toast.success('Surat berhasil ditambahkan');
    }

    closeForm();
    await getData();
  } catch (err) {
    if (err.response?.status === 422) {
      const v = err.response.data.errors;
      Object.keys(v).forEach((k) => (errs[k] = v[k][0]));
      toast.error('Validasi gagal, periksa form');
    } else {
      toast.error('Terjadi kesalahan saat menyimpan');
    }
  } finally {
    saving.value = false;
  }
};

const confirmDelete = async (item) => {
  if (!confirm(`Hapus surat ${item.nomor_surat}?`)) return;
  try {
    await api.delete(`/surat-masuk/${item.id}`);
    toast.success('Surat berhasil dihapus');
    getData();
  } catch {
    toast.error('Gagal menghapus surat');
  }
};

const fileUrl = (path) => `http://127.0.0.1:8000/storage/${path}`;

onMounted(getData);
</script>
