# Algorithm

Aplikasi e-learning berbasis React Native Expo SDK 58 + Expo Router + TypeScript strict dengan fitur daily streak, manajemen progress belajar, dan autentikasi Supabase.

## Setup Proyek

1. Salin file contoh environment:
   ```bash
   cp .env.example .env
   ```
2. Isi variabel lingkungan pada file `.env`:
   - `EXPO_PUBLIC_SUPABASE_URL`
   - `EXPO_PUBLIC_SUPABASE_ANON_KEY`
3. Instal dependensi:
   ```bash
   npm install
   ```
4. Jalankan aplikasi:
   ```bash
   npx expo start
   ```

## Fitur Auth Supabase & RLS
- Autentikasi pengguna menggunakan Supabase Auth (Sign In / Sign Up).
- Integrasi Row Level Security (RLS) pada database Supabase (lihat skema pada `supabase/schema.sql`).
- Token sesi disimpan secara aman menggunakan Expo SecureStore adapter.

## Struktur Folder Utama
- `src/app/(app)/*` : Halaman utama aplikasi (Home, Learn, Course Detail, Achievement, Profile, Help)
- `src/app/(auth)/*` : Halaman autentikasi (Login, Register, dsb.)
- `src/components/*` : Komponen UI modular (BottomNav, CourseCard, Header, dll.)
- `src/context/*` : Global state (Auth, Theme, LearningProgress)
- `src/lib/*` : Klien Supabase & utilitas SecureStore
- `src/storage/*` : Logika penyimpanan lokal
- `src/utils/*` : Fungsi pembantu (format tanggal, streak, dsb.)

## Modul 3
Integrasi API materi pembelajaran menggunakan Promise (`new Promise`, `resolve`, `reject`, `.then()`, `.catch()`, `.finally()`) sesuai ketentuan modul.
