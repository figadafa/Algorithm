# 📱 Algorithm — Aplikasi Pembelajaran Algoritma & Pelacakan Progres

**Algorithm** adalah aplikasi seluler (*cross-platform mobile application*) berbasis **React Native** dan **Expo Router** yang dirancang sebagai media pembelajaran interaktif.

Aplikasi ini membantu pengguna memahami berbagai konsep algoritma pemrograman secara terstruktur, lengkap dengan fitur pelacakan target harian (*Daily Goal*), kalkulasi *streak* aktivitas, integrasi REST API backend, serta pemanfaatan fitur *native* perangkat.

---

## 👥 Tim Pengembang

- **Figa Brilliant Daffa** (`202410370110424` / `@figadafa`)
- **Mohamad Akbar Noviandi** (`202410370110388` / `@akbarrt`)

*Mata Kuliah Pemrograman Mobile — Laboratorium Informatika, Universitas Muhammadiyah Malang (2026).*

---

## 🚀 Fitur Utama Aplikasi

1. **Autentikasi & Manajemen Sesi**

   Sistem masuk dan pendaftaran akun menggunakan integrasi Supabase Auth serta keamanan token lokal berbasis Expo SecureStore.

2. **Katalog Materi Pembelajaran**

   Mengambil data materi secara dinamis melalui REST API eksternal (*custom backend* berbasis Vercel Serverless Functions).

3. **Pelacakan Target & Streak**

   Kalkulasi aktivitas belajar harian secara berturut-turut (*streak*) untuk membantu menjaga konsistensi belajar pengguna.

4. **Fitur Native Perangkat**

   Pemanfaatan fitur perangkat menggunakan pustaka:
   - `expo-camera` — Akses kamera perangkat.
   - `expo-document-picker` — Pemilihan dokumen.
   - `expo-haptics` — Umpan balik getaran (*haptic feedback*).

5. **Dukungan Tema**

   Mendukung mode tampilan Gelap dan Terang (*Dark Mode / Light Mode*) serta menyimpan preferensi tema di perangkat.

6. **Pengingat Belajar**

   Menjadwalkan notifikasi lokal untuk pengingat harian dan sesi belajar tanpa layanan push remote.

---

## 📁 Struktur Direktori Proyek

```text
Algorithm/
├── api/                  # Backend REST API (Node.js & Vercel Serverless Functions)
├── supabase/             # Skema basis data SQL dan konfigurasi RLS
├── src/
│   ├── api/              # Klien HTTP & fungsi fetching data
│   ├── app/              # File-based routing (grup (auth) dan (app))
│   ├── components/       # Komponen UI modular
│   ├── context/          # Global State (AuthContext, LearningProgressContext, ThemeContext)
│   ├── data/             # Data statis & jalur pembelajaran
│   ├── hooks/            # Custom React Hooks
│   ├── lib/              # Konfigurasi Supabase & SecureStore
│   ├── storage/          # Penyimpanan lokal cache & streak
│   ├── styles/           # Desain & tema global aplikasi
│   └── utils/            # Fungsi helper (streakCalculator.ts)
├── package.json          # Daftar dependensi proyek
├── app.json              # Konfigurasi Expo
├── .env.example          # Contoh konfigurasi variabel lingkungan
└── README.md             # Dokumentasi utama proyek
```

---

## ⚙️ Cara Memasang & Menjalankan Proyek

### Prasyarat

Pastikan perangkat sudah memiliki perangkat lunak berikut:

- **Node.js** versi 18 atau lebih baru.
- **npm** (Node Package Manager).
- **Expo Go** di ponsel, atau emulator Android/iOS.

### 1. Kloning Repository & Masuk Direktori

Jalankan perintah berikut di terminal:

```bash
git clone https://github.com/figadafa/Algorithm.git
cd Algorithm
```

### 2. Instalasi Dependensi

Instal seluruh dependensi yang dibutuhkan proyek:

```bash
npm install
```

### 3. Siapkan Variabel Lingkungan

Salin berkas contoh `.env.example` menjadi `.env`:

```bash
cp .env.example .env
```

Kemudian, isi konfigurasi Supabase pada berkas `.env`:

```ini
EXPO_PUBLIC_SUPABASE_URL=https://xxxxxxxx.supabase.co
EXPO_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
```

> **Catatan:** Aplikasi akan menolak berjalan dan menampilkan pesan error apabila kedua variabel lingkungan tersebut kosong.

### 4. Siapkan Skema Database (Opsional)

Untuk membuat tabel database beserta kebijakan *Row Level Security* (RLS), jalankan isi berkas:

```text
supabase/schema.sql
```

Salin dan jalankan SQL tersebut melalui **SQL Editor** pada dashboard Supabase.

### 5. Jalankan Aplikasi

Jalankan perintah berikut untuk memulai Expo Development Server:

```bash
npx expo start
```

Setelah server berjalan:

- Pindai QR Code menggunakan aplikasi Expo Go.
- Tekan `a` untuk menjalankan aplikasi di Android.
- Tekan `i` untuk menjalankan aplikasi di iOS.

### 6. Modul Native Tambahan

Apabila pustaka native belum terpasang, jalankan:

```bash
npx expo install expo-camera expo-document-picker expo-haptics expo-media-library expo-secure-store
```

---

## 🧪 Script yang Tersedia

Berikut daftar perintah yang dapat digunakan selama pengembangan proyek:

| Perintah | Fungsi |
| :--- | :--- |
| `npm start` | Menjalankan Expo Development Server |
| `npm run android` | Menjalankan aplikasi di emulator/perangkat Android |
| `npm run ios` | Menjalankan aplikasi di simulator iOS |
| `npm run web` | Menjalankan aplikasi versi web |
| `npm run lint` | Memeriksa kualitas kode menggunakan ESLint |
| `npm run reset-project` | Mengembalikan proyek ke kondisi awal |

---

## 🔄 Alur Kerja Git Tim

### Struktur Branch

| Branch | Keterangan |
| :--- | :--- |
| `main` | Branch utama, berisi hasil merge yang siap untuk demo |
| `Figa` | Branch kerja Figa |
| `Akbar` / `akbar` | Branch kerja Akbar |

### Alur Kontribusi

Setiap anggota tim mengikuti alur kerja berikut:

1. Kerjakan fitur atau perbaikan pada branch masing-masing.
2. Uji kualitas kode menggunakan perintah:

   ```bash
   npm run lint
   ```

3. Lakukan commit setelah perubahan selesai diuji.
4. Ajukan **Pull Request (PR)** ke branch `main`.
5. Setelah PR berhasil di-merge, tarik perubahan terbaru dari `main` ke branch kerja masing-masing.

Contoh untuk branch Figa:

```bash
git checkout Figa
git merge main
```

---

## 📚 Dokumentasi Modul Pembelajaran

Proyek ini dibagi menjadi enam modul pembelajaran yang mencakup berbagai aspek pengembangan aplikasi mobile.

| Modul | Topik | Dokumentasi |
| :--- | :--- | :--- |
| Modul 1 | Sintaks Dasar, TypeScript, & UI | [`documentasi_modul_1.md`](docs/documentasi_modul_1.md) |
| Modul 2 | State, Hooks, Routing, & Tema | [`documentasi_modul_2.md`](docs/documentasi_modul_2.md) |
| Modul 3 | Asynchronous Programming & API | [`documentasi_modul_3.md`](docs/documentasi_modul_3.md) |
| Modul 4 | Storage, Supabase, & Autentikasi | [`documentasi_modul_4.md`](docs/documentasi_modul_4.md) |
| Modul 5 | Akses Perangkat | [`documentasi_modul_5.md`](docs/documentasi_modul_5.md) |
| Modul 6 | Notifikasi Lokal | [`documentasi_modul_6.md`](docs/documentasi_modul_6.md) |

Dokumen alur logika aplikasi tersedia di [`docs/algorithm-code-flow.pdf`](docs/algorithm-code-flow.pdf) (7 halaman).

Dokumentasi REST API backend dapat ditemukan pada:

```text
api/README.md
```

---

## 🔌 Ringkasan REST API

Proyek ini menyediakan REST API untuk mengambil metadata materi pembelajaran.

### Daftar Endpoint

| Method | Endpoint | Fungsi |
| :--- | :--- | :--- |
| `GET` | `/api/data` | Mengambil daftar metadata seluruh materi |
| `GET` | `/api/data?id=27010` | Mengambil detail satu materi berdasarkan ID |
| `GET` | `/api/data?kategori=RPL` | Memfilter materi berdasarkan kategori |
| `OPTIONS` | `/api/data` | Menangani preflight CORS |

### Kategori Materi

Kategori materi yang tersedia dalam aplikasi:

- **RPL** — Rekayasa Perangkat Lunak.
- **Game** — Pengembangan Game.
- **Data** — Pengolahan dan Pengelolaan Data.
- **Network** — Jaringan Komputer.

---

## 🗄️ Ringkasan Skema Database

Proyek ini menggunakan Supabase sebagai layanan backend dan database.

### Struktur Tabel

| Tabel | Fungsi |
| :--- | :--- |
| `profiles` | Menyimpan data profil pengguna |
| `learning_tasks` | Menyimpan status dan progres materi belajar pengguna |
| `streaks` | Menyimpan riwayat aktivitas, streak saat ini, dan streak terpanjang |

### Keamanan Database

Seluruh tabel dilindungi menggunakan **Row Level Security (RLS)**.

Kebijakan ini memastikan bahwa setiap pengguna hanya dapat mengakses dan mengelola data miliknya sendiri sesuai dengan aturan akses yang diterapkan.

Versi proyek ini memakai satu role, yaitu **pelajar**; tidak ada panel atau hak akses Admin. Pembatasan data dilakukan per pengguna melalui RLS.

---

## 🐞 Penanganan Error & Status UI

Setiap tampilan aplikasi yang memuat data memiliki tiga kondisi utama untuk memastikan pengalaman pengguna tetap baik.

| Kondisi | Keterangan |
| :--- | :--- |
| **Loading** | Menampilkan indikator ketika data sedang diambil dari server atau database |
| **Error** | Menampilkan pesan kesalahan beserta tombol untuk mencoba kembali (*retry*) |
| **Empty** | Menampilkan informasi ketika data kosong atau tidak ditemukan |

Ketiga kondisi tersebut diterapkan agar pengguna mendapatkan informasi yang jelas selama menggunakan aplikasi.

---

## 📄 Lisensi

Proyek ini dikembangkan untuk memenuhi kebutuhan akademis mata kuliah **Pemrograman Mobile, Laboratorium Informatika, Universitas Muhammadiyah Malang (2026)**.

Untuk informasi lebih lanjut mengenai ketentuan penggunaan dan distribusi proyek, silakan lihat berkas:

```text
LICENSE
```

---

<p align="center">
  <strong>Algorithm