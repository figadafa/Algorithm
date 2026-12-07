# a1 — Foto Materi, Haptics, dan Device Access

Dokumen ini mencatat perubahan kode yang dibuat untuk Modul 4 (Expo Device Access).
Tanggal: 8 Desember 2026 — branch: `akbar`.

## Ringkasan perubahan

| No | Fitur / perubahan | File |
|----|-------------------|------|
| a1 | Layar "Foto Materi" memakai `expo-camera` + simpan foto ke galeri (`expo-media-library`) | `src/app/(app)/camera.tsx` (baru) |
| a2 | Getaran ringan saat tombol mulai belajar ditekan (`expo-haptics`) | `src/components/DailyGoal.tsx` |
| a3 | Izin kamera & galeri di konfigurasi aplikasi | `app.json` |
| a4 | Menu "Foto Materi" di halaman Profil | `src/app/(app)/profile.tsx` |
| a5 | Perbaikan: haptics tidak boleh menghalangi materi terbuka | `src/components/LearningMaterialsList.tsx` |
| a6 | Perbaikan: alur izin kamera Android selalu menyediakan "Buka Pengaturan" | `src/app/(app)/camera.tsx` |

Library Expo Device Access yang dipakai:

- `expo-document-picker` (sudah ada, layar Materi Tambahan)
- `expo-camera` (baru, layar Foto Materi)
- `expo-media-library` (baru, menyimpan foto ke galeri)
- `expo-haptics` (baru, umpan balik getaran)

## a1 — Layar Foto Materi (`src/app/(app)/camera.tsx`)

File baru dengan pola modul:

- `TABLE OF CONTENTS`
- `1.1 IMPORTS`
- `1.2 EXPORT DEFAULT FUNCTION`
  - `2.1 STATE`
  - `2.2 FUNCTION`
  - `2.3 CONDITIONAL RENDERING`
  - `2.4 MAIN RENDER`
- `1.3 STYLESHEET`

Perilaku layar:

1. `useCameraPermissions()` dipakai untuk cek/minta izin kamera.
   - Izin masih dimuat (`permission === null`) → tampilan loading.
   - Izin belum diberikan → tombol **Izinkan Kamera**.
   - Jika izin ditolak → `Alert`. Jika `canAskAgain` bernilai `false`, Alert
     menawarkan **Buka Pengaturan** lewat `Linking.openSettings()`.
2. Kamera tampil dengan `<CameraView style={{ flex: 1 }} facing={facing} />`.
   State `facing` bertipe `CameraType` (`"back"` / `"front"`).
3. Tombol ganti kamera depan/belakang memakai `setFacing` (Codelab-3).
4. Tombol ambil foto memakai `takePictureAsync()` lewat `ref` kamera.
   Hasil disimpan di `useState` (`photoUri`) hanya untuk pratinjau —
   **tidak disimpan permanen**.
5. Foto bisa disimpan ke galeri perangkat dengan `expo-media-library`:
   - `requestPermissionsAsync(true)` (izin menulis saja),
   - lalu `Asset.create(photoUri)`.
6. Ruang bawah konten diberi `paddingBottom: 90` agar tidak tertutup
   `BottomNav`.

## a2 — Haptics di `src/components/DailyGoal.tsx`

Tambahan kecil tanpa mengubah logika yang ada:

```tsx
import * as Haptics from "expo-haptics";

const handleStartLearning = () => {
  // Tidak di-await agar kegagalan haptics tidak mengganggu alur.
  Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
  onStartLearning();
};
```

`onPress` tombol mulai belajar diganti dari `onStartLearning` menjadi
`handleStartLearning`. Sifat `disabled`, teks tombol, dan state lain tidak
berubah.

## a3 — Izin di `app.json`

Dua plugin ditambahkan ke array `plugins` (nilai `name`, `slug`, dan `scheme`
tidak diubah):

```json
[
  "expo-camera",
  {
    "cameraPermission": "Algorithm memakai kamera untuk memotret materi dari dosen.",
    "microphonePermission": false
  }
],
[
  "expo-media-library",
  {
    "photosPermission": "Algorithm memakai galeri untuk menyimpan foto materi.",
    "savePhotosPermission": "Algorithm memakai galeri untuk menyimpan foto materi."
  }
]
```

Catatan: perubahan plugin hanya berlaku setelah build/prebuild ulang aplikasi
(development build), bukan hanya reload di Expo Go.

## a4 — Menu di `src/app/(app)/profile.tsx`

Satu blok baru setelah kartu **Materi Tambahan**: kartu menu **Foto Materi**
dengan ikon `photo-camera`, deskripsi singkat, dan chevron. Menekan kartu
memanggil `router.push("/camera")`. Tidak ada perubahan lain di file ini.

## a5 — Perbaikan haptics di `LearningMaterialsList.tsx`

Masalah: `await Haptics.impactAsync(...)` berada di dalam `try` yang sama
dengan `Linking.openURL`. Di perangkat yang tidak punya modul haptics
(dev build lama), error haptics membuat materi gagal terbuka dan muncul Alert
"Gagal membuka materi".

Perbaikan:

```tsx
const openMaterial = async () => {
  // Tidak di-await dan error diabaikan agar materi tetap terbuka.
  Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium).catch(() => {});

  try {
    const url = new URL(material.url);
    // ... kode lama tetap sama
```

## a6 — Perbaikan izin kamera Android di `camera.tsx`

Masalah: setelah user memilih "Don't allow", tombol **Izinkan Kamera** hanya
menampilkan Alert tanpa jalan keluar karena `canAskAgain` masih `true` padahal
dialog sistem tidak muncul lagi.

Perbaikan:

1. `handleRequestPermission` mengecek `permission.canAskAgain`. Jika `false`,
   langsung tampilkan Alert.
2. Alert penolakan **selalu** punya tombol **Buka Pengaturan**
   (`Linking.openSettings()`), baik `canAskAgain` `true` maupun `false`.
3. Ditambah `AppState` listener: setiap aplikasi kembali aktif (misalnya
   setelah mengaktifkan izin di pengaturan), `getPermission()` dipanggil ulang
   supaya layar kamera langsung tampil tanpa restart aplikasi.

## Catatan haptics di Android

Error `Haptics.impactAsync is not available on android` berarti modul native
`expo-haptics` belum ikut terpasang di aplikasi yang berjalan (biasanya
development build yang dibuat sebelum `expo-haptics` ditambahkan). Kode sudah
tahan terhadap kondisi ini, tetapi agar getaran benar-benar terasa:

- jika memakai **Expo Go**: pastikan Expo Go versi SDK 58;
- jika memakai **development build**: buat ulang build (`npx expo run:android`
  atau EAS build) setelah `expo-haptics` terpasang.

## Cara menguji (harus di HP, bukan emulator/web)

1. Dependency yang dipakai: `expo-camera`, `expo-haptics`, dan
   `expo-media-library` (semua versi ~58.x, sudah terpasang).

2. Jalankan aplikasi, lalu buka **Profile → Foto Materi**.
3. Saat pertama dibuka, tekan **Izinkan Kamera** dan setujui izin kamera.
4. Coba tombol ganti kamera depan/belakang.
5. Tekan tombol kamera untuk memotret, lihat pratinjau, lalu
   **Simpan ke Galeri** dan cek galeri HP.
6. Kembali ke Home, tekan **START →** pada Daily Goal; HP harus bergetar
   ringan (haptics tidak terasa di emulator/web).
7. Uji juga penolakan izin: tolak izin kamera → muncul Alert; jika izin
   "jangan tanya lagi", Alert menawarkan **Buka Pengaturan**.

## Verifikasi

- `npx tsc --noEmit` → harus bersih.
- `npx expo lint` → harus bersih.
- Sebelum `tsc`, jalankan `npx expo start` sekali lalu `Ctrl+C` agar tipe rute
  Expo Router (`typedRoutes`) mengenali `/camera`.
