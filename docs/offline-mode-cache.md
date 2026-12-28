# Mode Offline Materi

Dokumen ini menjelaskan cache baca materi pembelajaran. Cache membantu pengguna melihat materi yang pernah berhasil dimuat ketika koneksi jaringan sementara tidak tersedia.

## Berkas terkait

| Berkas | Tanggung jawab |
|---|---|
| `src/lib/local/materialsCache.ts` | Membaca dan menyimpan daftar materi di AsyncStorage. |
| `src/hooks/useLearningMaterials.ts` | Memuat cache terlebih dahulu, memperbarui dari API, dan memilih tampilan error atau notice offline. |
| `src/components/LearningMaterialsList.tsx` | Menampilkan materi, status pemuatan, error, dan aksi coba lagi. |

## Cara kerja

1. Hook membaca cache materi dari AsyncStorage.
2. Jika data cache tersedia, materi ditampilkan sebelum permintaan jaringan selesai.
3. Hook mengambil data terbaru dari endpoint API.
4. Jika permintaan berhasil, daftar terbaru ditampilkan dan cache diperbarui.
5. Jika permintaan gagal, daftar cache tetap ditampilkan dengan pemberitahuan offline; tanpa cache, aplikasi menampilkan error dan tombol untuk mencoba lagi.

Cache ini bersifat baca-saja. Tugas belajar di Supabase tetap memerlukan koneksi jaringan; sinkronisasi perubahan offline belum diterapkan.

## Cara uji

1. Buka layar Belajar saat online dan tunggu materi tampil.
2. Putuskan koneksi internet, lalu buka ulang layar atau aplikasi.
3. Pastikan data tersimpan masih terlihat dan pemberitahuan offline muncul jika pembaruan jaringan gagal.
4. Pulihkan koneksi, tekan **Coba muat ulang**, dan pastikan daftar diperbarui.
