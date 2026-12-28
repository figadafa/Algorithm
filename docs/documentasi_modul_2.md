# Modul 2 — Routing (Expo Router) & Manajemen Tema (Dark/Light Mode)

Mata kuliah Pemrograman Mobile, Laboratorium Informatika, Universitas Muhammadiyah Malang  
(Modul versi 3.1, Oktober 2026).

Dokumen ini mencatat **apa yang dikerjakan Figa dan Akbar** pada Modul 2 di proyek **Algorithm** (penerapan routing halaman dengan Expo Router dan penambahan fitur tema Dark/Light mode).

[← Kembali ke README utama](../../README.md)

## Daftar Isi
1. [Tujuan dan target modul](#1-tujuan-dan-target-modul)
2. [Tim dan pembagian kerja](#2-tim-dan-pembagian-kerja)
3. [Pekerjaan Figa](#3-pekerjaan-figa)
4. [Pekerjaan Akbar](#4-pekerjaan-akbar)
5. [Penerapan materi Modul 2](#5-penerapan-materi-modul-2)
6. [Riwayat commit Modul 2](#6-riwayat-commit-modul-2)

---

## 1. Tujuan dan target modul
**Tujuan:** Memahami navigasi aplikasi seluler berbasis file menggunakan Expo Router serta mengimplementasikan manajemen tema dinamis (*Dark Mode / Light Mode*) menggunakan React Context.

**Target:**
- Mengimplementasikan navigasi antarhalaman dengan Expo Router.
- Membuat struktur layout bertingkat menggunakan berkas `_layout.tsx`.
- Menerapkan pengalihan tema tampilan gelap dan terang secara global.
- Mengatur route secara eksplisit melalui `<Stack.Screen>` di root layout.
- Menyimpan pilihan tema agar tetap berlaku setelah aplikasi dimulai ulang.

---

## 2. Tim dan pembagian kerja

| Anggota | Akun GitHub | Peran di Modul 2 |
|---|---|---|
| **Figa** (Figa Brilliant Daffa) | `figadafa` | Menyiapkan struktur dasar routing dan pembaruan modul 2 (*update modul2*). |
| **Akbar** (Mohamad Akbar Noviandi) | `akbarrt` | Menambahkan routing perpindahan halaman dan fungsionalitas tema *Dark/Light mode*. |

---

## 3. Pekerjaan Figa
- Melakukan pembaruan dan sinkronisasi struktur rute awal modul 2 (`76a37f0` - *update modul2*).
- Memastikan konfigurasi Expo Router mengenali direktori file dengan benar.

---

## 4. Pekerjaan Akbar
- Menambahkan routing perpindahan antarhalaman aplikasi (`ae6f528` - *feat: tambah routing halaman & dark mode/light mode*).
- Mengimplementasikan pengelola tema (*ThemeContext*) agar pengguna dapat beralih antara mode gelap dan terang dengan mulus.

---

## 5. Penerapan materi Modul 2
- **File-Based Routing:** Pemanfaatan sistem folder Expo Router di mana setiap berkas merepresentasikan rute halaman aplikasi.
- **Theme Management:** Penggunaan Context API untuk menyimpan preferensi tema pengguna secara global di seluruh komponen UI.

---

## 6. Riwayat commit Modul 2
| Tanggal | Commit | Penulis | Pesan |
|---|---|---|---|
| Okt | `76a37f0` | Figa | update modul2 |
| Okt | `ae6f528` | Akbar | feat: tambah routing halaman & dark mode/light mode |
| Okt | `53dd142` | Tim | Merge pull request #3 from figadafa/Akbar |
