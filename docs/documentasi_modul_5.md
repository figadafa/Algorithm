# Modul 5 — Integrasi Fitur Native Perangkat (Camera, Document Picker, & Haptics)

Mata kuliah Pemrograman Mobile, Laboratorium Informatika, Universitas Muhammadiyah Malang  
(Modul versi 3.1, Desember 2026).

Dokumen ini mencatat **apa yang dikerjakan Figa dan Akbar** pada Modul 5 di proyek **Algorithm** (implementasi akses perangkat keras dan pustaka native Expo seperti Camera, Document Picker, Media Library, dan Haptic feedback).

[← Kembali ke README utama](../../README.md)

## Daftar Isi
1. [Tujuan dan target modul](#1-tujuan-dan-target-modul)
2. [Tim dan pembagian kerja](#2-tim-dan-pembagian-kerja)
3. [Pekerjaan Figa](#3-pekerjaan-figa)
4. [Pekerjaan Akbar](#4-pekerjaan-akbar)
5. [Penerapan materi Modul 5](#5-penerapan-materi-modul-5)
6. [Riwayat commit Modul 5](#6-riwayat-commit-modul-5)

---

## 1. Tujuan dan target modul
**Tujuan:** Memahami cara mengakses fitur native perangkat seluler (*Device APIs*) menggunakan modul Expo, menerapkan pemilih dokumen, pemanfaatan kamera perangkat, serta memberikan umpan balik sensorik (*haptic feedback*) kepada pengguna.

**Target:**
- Mengintegrasikan modul `expo-camera` untuk fitur kamera dan pengambilan foto.
- Mengimplementasikan `expo-document-picker` untuk pemilihan berkas dokumen eksternal.
- Menambahkan modul `expo-haptics` untuk efek getaran sentuhan pada interaksi komponen.
- Menyempurnakan aplikasi untuk kelayakan demo akhir.

---

## 2. Tim dan pembagian kerja

| Anggota | Akun GitHub | Peran di Modul 5 |
|---|---|---|
| **Figa** (Figa Brilliant Daffa) | `figadafa` | Instalasi awal pustaka perangkat native, pengembangan layar materi tambahan dengan dokumen picker, penambahan menu ekstra di profil, dan integrasi haptic feedback awal. |
| **Akbar** (Mohamad Akbar Noviandi) | `akbarrt` | Pembaruan versi dependensi paket, pengembangan komponen `CameraScreen` dengan manajemen izin akses, integrasi kamera ke layar profil, serta peningkatan efek haptic pada komponen `DailyGoal` dan `LearningMaterialsList`. |

---

## 3. Pekerjaan Figa
- Melakukan instalasi awal dan konfigurasi pustaka perangkat keras Expo (`1f7e61c` - *pasang expo-location, expo-camera, expo-document-picker, expo-haptics*).
- Menambahkan layar materi tambahan dengan integrasi `expo-document-picker` (`81049c1`).
- Menambahkan menu akses materi tambahan pada halaman profil (`ad3f0c1`).
- Menyematkan efek *haptic feedback* awal pada komponen materi pembelajaran (`9bf8d69`).
- Menyusun dokumentasi rangkuman perubahan akhir (`ac0f2ff`) serta pembersihan error *linting/TypeScript* (`7f1b732`, `9841901`).

---

## 4. Pekerjaan Akbar
- Melakukan pembaruan versi dependensi pada `package.json`.
- Membangun komponen `CameraScreen` lengkap dengan penanganan izin akses kamera perangkat.
- Mengintegrasikan fungsionalitas kamera ke dalam `ProfileScreen` agar dapat diakses pengguna.
- Menyempurnakan komponen `DailyGoal` dan `LearningMaterialsList` dengan tambahan *haptic feedback* saat tombol ditekan atau materi dibuka.

---

## 5. Penerapan materi Modul 5
- **Device Modules API:** Memanfaatkan pustaka native Expo untuk mengakses kamera dan dokumen langsung dari aplikasi React Native.
- **Interactive Feedback:** Menerapkan efek sensorik (*haptic feedback*) untuk meningkatkan kenyamanan pengalaman pengguna (*UX*).

Implementasi aktif saat ini menggunakan kamera, pemilih dokumen, dan haptics (serta media library untuk menyimpan foto). Fitur lokasi sengaja tidak disertakan pada versi demo agar cakupan perangkat lebih ringkas; dua akses perangkat yang diperlukan rubrik tetap tersedia.

---

## 6. Riwayat commit Modul 5
| Tanggal | Commit | Penulis | Pesan |
|---|---|---|---|
| Des | `ac0f2ff` | Figa | docs: add Modul 4 change summary |
| Des | `1f7e61c` | Akbar / Figa | chore: pasang expo-location, expo-camera, expo-document-picker, expo-haptics |
| Des | `81049c1` | Figa | feat: tambah layar materi tambahan dengan expo-document-picker |
| Des | `ad3f0c1` | Figa | feat: tambah menu materi tambahan di profile |
| Des | `9bf8d69` | Figa | feat: tambahkan haptic ke LearningMaterial |
| Des | `66525d1` | Akbar | feat: update dependencies and add camera functionality |
| Des | `f767949` | Tim | Merge pull request #10 from figadafa/akbar |