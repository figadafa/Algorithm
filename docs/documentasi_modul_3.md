# Modul 3 — Pembuatan Custom REST API & Integrasi Data Asinkron

Mata kuliah Pemrograman Mobile, Laboratorium Informatika, Universitas Muhammadiyah Malang  
(Modul versi 3.1, November 2026).

Dokumen ini mencatat **apa yang dikerjakan Figa dan Akbar** pada Modul 3 di proyek **Algorithm** (pembuatan custom REST API backend, crawling data Wikipedia, serta integrasi pemanggilan API ke aplikasi mobile).

[← Kembali ke README utama](../../README.md)

## Daftar Isi
1. [Tujuan dan target modul](#1-tujuan-dan-target-modul)
2. [Tim dan pembagian kerja](#2-tim-dan-pembagian-kerja)
3. [Pekerjaan Figa](#3-pekerjaan-figa)
4. [Pekerjaan Akbar](#4-pekerjaan-akbar)
5. [Penerapan materi Modul 3](#5-penerapan-materi-modul-3)
6. [Riwayat commit Modul 3](#6-riwayat-commit-modul-3)

---

## 1. Tujuan dan target modul
**Tujuan:** Memahami pembuatan layanan *Custom REST API* menggunakan Node.js dan Vercel Serverless Functions, menerapkan teknik *web crawling* data, serta mengintegrasikan pemanggilan API eksternal pada aplikasi seluler.

**Target:**
- Membuat backend REST API read-only (`api/data.js`) dengan sumber data JSON (`data.json`).
- Menggunakan skrip Python (`crawler.py`) untuk mengumpulkan data materi dari Wikipedia.
- Menyusun dokumentasi spesifikasi API (`README_API.md`).
- Mengimplementasikan `fetch` pada aplikasi React Native untuk menampilkan data materi pembelajaran secara dinamis.

---

## 2. Tim dan pembagian kerja

| Anggota | Akun GitHub | Peran di Modul 3 |
|---|---|---|
| **Figa** (Figa Brilliant Daffa) | `figadafa` | Meninjau dokumentasi integrasi API, melakukan pengujian fungsionalitas antarmuka, dan sinkronisasi modul *frontend*. |
| **Akbar** (Mohamad Akbar Noviandi) | `akbarrt` | Membangun Custom REST API backend (`api/` folder), skrip crawler Wikipedia (`crawler.py`), dokumentasi `README_API.md`, serta integrasi *fetching* data ke aplikasi mobile (`src/api/learningMaterials.ts`). |

---

## 3. Pekerjaan Figa
- Mengoordinasikan pengujian respons API pada aplikasi seluler.
- Membantu menyelaraskan struktur data respons API agar sesuai dengan komponen antarmuka *frontend*.

---

## 4. Pekerjaan Akbar
- Membuat dan mendesain arsitektur *Custom REST API* berbasis Vercel Serverless Functions di folder `api/`.
- Menulis skrip *crawling* data Wikipedia (`crawler.py`) dan menyiapkan sumber data `data.json` dengan 19 materi dari 4 kategori (RPL, Game, Data, Network).
- Menyusun dokumentasi teknis API secara lengkap di `README_API.md`.
- Mengembangkan modul *client-side API fetching* (`src/api/learningMaterials.ts`) dan Custom Hook `useLearningMaterials`.

---

## 5. Penerapan materi Modul 3
- **Custom REST API Development:** Membangun endpoint HTTP GET dengan parameter query (berdasarkan `id` dan `kategori`) serta penanganan status CORS dan HTTP Code (200, 404, 405, 500).
- **Asynchronous Data Fetching:** Menghubungkan aplikasi React Native ke server API eksternal secara asinkron dengan penanganan *loading* dan *error state*.

---

## 6. Riwayat commit Modul 3
| Tanggal | Commit | Penulis | Pesan |
|---|---|---|---|
| Nov | `6fbb6d2` | Akbar | Adding API soucer and crawler (Folder `api/`, `crawler.py`, `data.json`, `README_API.md`) |
| Nov | `e3ef423` | Akbar | Modul 3 Demo (Integrasi API ke React Native & Custom Hooks) |
| Nov | `a2e39b7` | Figa | docs: update README to clarify API integration and error handling details |
