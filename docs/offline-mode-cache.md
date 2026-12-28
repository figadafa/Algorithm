# Offline Mode (Cache Materi + Token Push)

Dokumen ini menjelaskan pengembangan fitur **offline mode terbatas** pada aplikasi **Algorithm**: cache materi pembelajaran dan cache token push. Ruang lingkup ini sengaja tidak mencakup antrean sinkronisasi CRUD task ke Supabase.

## Tujuan

- Materi pembelajaran tetap bisa ditampilkan saat perangkat offline atau API gagal, selama data pernah berhasil dimuat sebelumnya.
- Token push terakhir tetap bisa dilihat/disalin saat registrasi ulang gagal (misalnya offline), sehingga pengguna tidak kehilangan token yang sudah pernah didapat.

## Ruang lingkup

**Termasuk:**
- Cache lokal daftar materi dari API `https://algorithm-api-ten.vercel.app/api/data`.
- Cache lokal token push Expo per user.
- Status UI saat data berasal dari cache.

**Belum termasuk (di luar scope):**
- Outbox/queue sinkronisasi `learning_tasks` ke Supabase.
- Retry otomatis di background saat koneksi kembali.
- Penyelesaian konflik data server vs lokal.

## File yang ditambah/diubah

| File | Perubahan |
|---|---|
| `src/lib/local/materialsCache.ts` | Helper simpan/muat cache materi di `AsyncStorage` (`@learning_materials_cache:v1`). |
| `src/lib/local/pushTokenCache.ts` | Helper simpan/muat cache token push per user (`@push_token:<userId>`). |
| `src/hooks/useLearningMaterials.ts` | Strategi cache-first + network refresh; fallback ke cache saat fetch gagal. |
| `src/components/LearningMaterialsList.tsx` | Menampilkan `notice` non-blocking dan tetap merender data cache saat refresh/gagal. |
| `src/app/(app)/learn.tsx` | Meneruskan `notice` ke daftar materi. |
| `src/app/(app)/course/[id].tsx` | Meneruskan `notice` ke daftar materi. |
| `src/app/(app)/push.tsx` | Muat token tersimpan saat buka layar; simpan token baru saat sukses; tampilkan token tersimpan saat registrasi gagal. |

## Cara kerja

### 1. Cache materi

1. Hook `useLearningMaterials()` mencoba membaca cache dari `AsyncStorage`.
2. Jika cache ada, data langsung ditampilkan agar layar tidak kosong.
3. Hook tetap melakukan fetch ke API.
4. Jika fetch sukses: data terbaru ditampilkan dan disimpan ke cache.
5. Jika fetch gagal:
   - ada cache → data cache tetap ditampilkan, muncul notice “Menampilkan data tersimpan (offline)…”;
   - tidak ada cache → tampilkan error + tombol “Coba lagi”.

Catatan: cache materi adalah cache baca (read cache), bukan sumber kebenaran server.

### 2. Cache token push

1. Saat layar `/push` dibuka, aplikasi memuat token push tersimpan untuk user aktif.
2. Saat tombol “Daftarkan perangkat” sukses, token baru disimpan ke `AsyncStorage`.
3. Saat pendaftaran gagal (mis. offline/izin/device), aplikasi mencoba menampilkan token tersimpan terakhir agar tetap bisa disalin.
4. UI menampilkan waktu simpan token (`cachedAt`) bila tersedia.

Catatan: token lama bisa saja tidak lagi valid setelah reinstall/build baru; gunakan “Daftarkan perangkat” lagi saat online.

## Cara uji manual

### Materi
1. Buka aplikasi saat online, masuk ke halaman Learn/Course sampai materi tampil.
2. Matikan internet (mode pesawat).
3. Tutup dan buka ulang layar/aplikasi.
4. Materi tetap tampil dari cache; notice offline muncul jika refresh gagal.
5. Nyalakan internet, tekan “Coba muat ulang” → data diperbarui dan cache diperbarui.

### Token push
1. Di HP fisik, buka `/push` saat online dan daftar token sampai berhasil.
2. Pastikan token tampil dan waktu simpan muncul.
3. Matikan internet / buat registrasi gagal.
4. Buka ulang `/push` → token tersimpan tetap tampil dan bisa disalin.
5. Saat online, daftar ulang untuk memperbarui token.

## Batasan & pengembangan lanjut

- Belum ada indikator koneksi global (NetInfo) dan belum ada auto-sync saat koneksi pulih.
- `learning_tasks` masih online-only; untuk offline penuh perlu local cache + outbox queue + replay ke Supabase.
- Perlu kebijakan invalidasi cache (TTL/versi) jika struktur data materi berubah.
