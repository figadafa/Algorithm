# Modul 4 — Database Relational, Autentikasi, & Row Level Security (RLS)

Mata kuliah Pemrograman Mobile, Laboratorium Informatika, Universitas Muhammadiyah Malang  
(Modul versi 3.1, Desember 2026).

Dokumen ini mencatat **apa yang dikerjakan Figa dan Akbar** pada Modul 4 di proyek **Algorithm** (implementasi basis data Supabase, manajemen sesi autentikasi, serta pengamanan tabel menggunakan RLS).

[← Kembali ke README utama](../../README.md)

## Daftar Isi
1. [Tujuan dan target modul](#1-tujuan-dan-target-modul)
2. [Tim dan pembagian kerja](#2-tim-dan-pembagian-kerja)
3. [Pekerjaan Figa](#3-pekerjaan-figa)
4. [Pekerjaan Akbar](#4-pekerjaan-akbar)
5. [Penerapan materi Modul 4](#5-penerapan-materi-modul-4)
6. [Riwayat commit Modul 4](#6-riwayat-commit-modul-4)

---

## 1. Tujuan dan target modul
**Tujuan:** Memahami perancangan basis data relasional berbasis cloud (Supabase PostgreSQL), penerapan kebijakan keamanan data (*Row Level Security / RLS*), serta manajemen autentikasi pengguna secara aman dan terintegrasi.

**Target:**
- Merancang skema tabel basis data relasional (Profile, Learning Progress, Streak).
- Menerapkan *Row Level Security* (RLS) untuk memastikan setiap pengguna hanya dapat mengakses datanya sendiri.
- Mengintegrasikan autentikasi Supabase (`AuthContext`) dengan penyimpanan kredensial yang aman (`SecureStore`).
- Melakukan sinkronisasi data *real-time* antara aplikasi dan basis data.

---

## 2. Tim dan pembagian kerja

| Anggota | Akun GitHub | Peran di Modul 4 |
|---|---|---|
| **Figa** (Figa Brilliant Daffa) | `figadafa` | Perancangan arsitektur basis data, implementasi RLS, penyiapan `AuthContext`, dan keamanan penyimpanan token. |
| **Akbar** (Mohamad Akbar Noviandi) | `akbarrt` | Integrasi antarmuka login/registrasi dengan Supabase Auth, pengembangan logika sinkronisasi progres, serta perbaikan UI form autentikasi. |

---

## 3. Pekerjaan Figa
- Menulis skema database di `supabase/schema.sql` dan mendefinisikan kebijakan RLS untuk keamanan data (`a9c0615` - *feat: schema learning_tasks dengan RLS*).
- Membangun `AuthContext` untuk manajemen sesi (`1b43fb9`) dan menggunakan `SecureStore` untuk menyimpan token pengguna (`388e9a1`).
- Memisahkan logika autentikasi dari komponen UI agar lebih terstruktur (`62844be`).

---

## 4. Pekerjaan Akbar
- Mengembangkan antarmuka form login dan registrasi yang terkoneksi ke Supabase (`72a4204`, `83ce72f`).
- Melakukan pembaruan tampilan antarmuka form agar lebih intuitif (`3d4ec77` - *Upgrading UI for login form*).
- Menangani sinkronisasi data progres belajar pengguna agar tetap akurat berdasarkan ID akun masing-masing (`d399190` - *feat(streak): scope streak data per user account*).

---

## 5. Penerapan materi Modul 4
- **Database Relational:** Memanfaatkan PostgreSQL Supabase untuk menyimpan relasi antara profil pengguna, tugas belajar, dan histori streak.
- **Security (RLS):** Menerapkan aturan RLS di sisi server untuk menjamin integritas dan privasi data pengguna secara otomatis.
- **Authentication:** Menggunakan token berbasis JWT dari Supabase Auth untuk mengelola sesi masuk pengguna secara aman.

---

## 6. Riwayat commit Modul 4
| Tanggal | Commit | Penulis | Pesan |
|---|---|---|---|
| Nov | `a9c0615` | Figa | feat: schema learning_tasks dengan RLS dan data layer |
| Nov | `72a4204` | Akbar | feat(auth): add login and registration screen |
| Nov | `d399190` | Akbar | feat(streak): scope streak data per user account |
| Des | `ac0f2ff` | Figa | docs: add Modul 4 change summary |
| Des | `f767949` | Tim | Merge pull request #10 from figadafa/akbar |