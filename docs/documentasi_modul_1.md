# Modul 1 — Sintaks & UI Dasar

Mata kuliah Pemrograman Mobile, Laboratorium Informatika, Universitas Muhammadiyah Malang
(Modul versi 3.1, Agustus 2026).

Dokumen ini mencatat **apa yang dikerjakan Figa dan Akbar** pada Modul 1 di proyek **Algorithm**
(aplikasi e-learning React Native + Expo Router + TypeScript), lengkap dengan commit sebagai
bukti dan ringkasan materi yang diterapkan.

[← Kembali ke README utama](../../README.md)

## Daftar Isi

1. [Tujuan dan target modul](#1-tujuan-dan-target-modul)
2. [Tim dan pembagian kerja](#2-tim-dan-pembagian-kerja)
3. [Pekerjaan Figa](#3-pekerjaan-figa)
4. [Pekerjaan Akbar](#4-pekerjaan-akbar)
5. [Penerapan materi Modul 1](#5-penerapan-materi-modul-1)
6. [Kondisi kode sekarang dibanding Modul 1](#6-kondisi-kode-sekarang-dibanding-modul-1)
7. [Codelab 1–5](#7-codelab-15)
8. [Tugas pekan demo dan rubrik](#8-tugas-pekan-demo-dan-rubrik)
9. [Catatan](#9-catatan)

---

## 1. Tujuan dan target modul

**Tujuan:** memahami sintaks dasar React Native, memahami JSX/TSX dan komponen UI dasar, serta
mampu menyusun antarmuka dasar.

**Target:**

- Memakai sintaks dasar TypeScript dan tipe data.
- Membuat dan menyusun UI dengan JSX/TSX.
- Memakai komponen dasar (`View`, `Text`, `Image`, `TextInput`, `Button`, `Pressable`).
- Menerapkan styling dan layout dasar.

**Kata kunci:** Komponen, StyleSheet, Sintaks TypeScript, Dependency.

---

## 2. Tim dan pembagian kerja

| Anggota | Akun GitHub | Peran di Modul 1 |
|---|---|---|
| **Figa** (Figa Brilliant Daffa) | `figadafa` | Setup project, pembersihan template Expo, dan membuat **landing page** lengkap dalam satu berkas |
| **Akbar** (Mohamad Akbar Noviandi) | `akbarrt` | **Refactor** landing page menjadi komponen terpisah dan memindahkan konstanta style ke berkas eksternal |

**Alur kerja:** Figa mengerjakan di branch `Figa` → PR #1 digabung ke `main`. Akbar mengambil
hasilnya, mengerjakan di branch `Akbar` → PR #2 digabung ke `main`.

**Rentang waktu Modul 1:** 4–5 Oktober 2026. Pekerjaan sesudah itu (mulai 19 Oktober) masuk
Modul 2 dan seterusnya.

### Riwayat commit Modul 1

| Tanggal | Commit | Penulis | Pesan | Isi |
|---|---|---|---|---|
| 4 Okt | `287e5a4` | Figa | Initial commit | Repository dibuat di GitHub |
| 4 Okt | `5f967e2` | Figa | Frist Setup | Project Expo dari template, `.gitignore`, ekstensi VS Code, lisensi |
| 5 Okt | `ff0a59d` | Figa | Clean Setup | Menghapus aset dan komponen contoh template (41 berkas) |
| 5 Okt | `efebff8` | Figa | clean setup | Mengosongkan `_layout.tsx` dan `index.tsx` bawaan |
| 5 Okt | `e5af73a` | Figa | Clean Setup | Menghapus `AGENTS.md` dan `CLAUDE.md` bawaan |
| 5 Okt | `2ff64ea` | Figa | feat: implement landing page | Landing page, `_layout.tsx`, ESLint, paket `@expo/vector-icons` |
| 5 Okt | `681a146` | Figa | Merge pull request #1 | Gabung branch `Figa` ke `main` |
| 5 Okt | `cd967aa` | Akbar | Refactoring File Structure | Memecah `index.tsx` menjadi 5 komponen + `theme.ts` |
| 5 Okt | `af0533f` | Akbar | Merge pull request #2 | Gabung branch `Akbar` ke `main` |

---