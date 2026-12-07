# Figa Branch Update

This branch contains the following updates and features:

## Features Implemented:
*   **User Authentication & Management:**
    *   Implemented Supabase authentication for user registration and login (Codelab 3).
    *   Integrated `expo-secure-store` for secure token storage (Codelab 1).
    *   Refactored authentication logic to separate it from the UI, removed vault demo screen, and utilized secure storage within the Supabase adapter.
*   **Learning & Data Management:**
    *   Designed and implemented the `learning_tasks` schema with Row Level Security (RLS) and a data layer.
    *   Developed daily learning goal tracking and streak management using `AsyncStorage`.
    *   Enhanced material link handling with HTTPS validation and error alerts.
*   **User Interface & Experience:**
    *   Introduced page routing and implemented dark/light mode functionality.
    *   Created a landing page for the application.
    *   Improved layout handling by importing `SafeAreaView` from `react-native-safe-area-context`.
    *   Ensured learning progress is preserved across different navigation states.
*   **Supabase Integration:**
    *   Set up the Supabase client and integrated health checks (Codelab 2).
    *   Added message type to login and session checks to Supabase health.

## Project Structure & Refinements:
*   Refactored the overall file structure for better organization.
*   Updated documentation (README) to clarify API integration and enhance error handling details.
*   Adjusted `async-storage` version to 2.2.0 and ignored `.env` files.
Dokumentasi ini merangkum seluruh perbaikan, pembersihan, serta fitur yang telah diimplementasikan pada branch Figa proyek e-learning Algorithm (React Native Expo SDK 58 + Expo Router + TypeScript strict).
1. Ringkasan Perbaikan & Pembersihan Sistem
-Sinkronisasi Lockfile (package-lock.json): Menyelaraskan dependensi dan lockfile agar bersih dan sukses saat menjalankan npm ci.
-Typecheck & Linting: Memastikan npx tsc --noEmit dan npx expo lint bersih tanpa error maupun warning yang tidak perlu (termasuk pembersihan import yang tidak terpakai seperti Platform di supabase.ts).
-Pembersihan Kode Mati (Dead Code): Menghapus file src/api/users.ts dan src/hooks/useusers.ts yang tidak digunakan dan tidak sesuai validator.
-Perbaikan Navigasi & Label (BottomNav, navItems, helpdemo):
-Mengganti nama komponen LearnScreen menjadi HelpScreen pada src/app/(app)/helpdemo.tsx.
-Menyesuaikan label "help" menjadi "Help" serta key navigasinya di src/data/navItems.ts dan src/components/BottomNav.tsx.
-Menghapus field statis isActive dari NavItem karena status aktif menu kini dihitung secara dinamis berdasarkan pathname.
-Pesan Error Environment Supabase: Memperjelas pesan error pada src/lib/supabase.ts agar memberikan instruksi salin .env.example ke .env dengan jelas saat variabel belum terisi.
-Pembersihan Konfigurasi & Typo:
-Menghapus exclude folder backup-figa-progress yang tidak ada di tsconfig.json.
-Memperbaiki typo nama project dari "e-leariningmobileapp" / "E-LeariningMobileApp" menjadi "e-learningmobileapp" / "E-LearningMobileApp" pada package.json dan app.json tanpa mengubah slug atau scheme.
-Pembersihan Debug: Menghapus sisa console.log debug pada src/app/(app)/index.tsx dan src/context/LearningProgressContext.tsx (mempertahankan console.error).
2. Fitur Tambahan Terbaru
-Integrasi Haptic Feedback: Menambahkan efek getar (expo-haptics) pada tombol interaksi dan pembukaan materi (LearningMaterialsList.tsx) dengan posisi eksekusi di awal event handler agar respons lebih instan dan konsisten.
-Layar Materi Tambahan (expo-document-picker):
-Menambahkan halaman src/app/(app)/document.tsx yang memungkinkan pengguna memilih file/dokumen materi tambahan dari perangkat.
-Menambahkan akses menu "Materi Tambahan" pada halaman Profile (src/app/(app)/profile.tsx).
3. Panduan Setup Proyek
1.Salin file contoh environment:
cp .env.example .env
2.Isi variabel lingkungan pada file .env:
-EXPO_PUBLIC_SUPABASE_URL
-EXPO_PUBLIC_SUPABASE_ANON_KEY
3.Instal dependensi:
npm install
4.Jalankan aplikasi:
npx expo start
4. Struktur Folder Utama
-src/app/(app)/* : Halaman utama aplikasi (Home, Learn, Course Detail, Achievement, Profile, Help, Document)
-src/app/(auth)/* : Halaman autentikasi (Login, Register, Supabase Health)
-src/components/* : Komponen UI modular (BottomNav, CourseCard, Header, LearningMaterialsList, dll.)
-src/context/* : Global state (Auth, Theme, LearningProgress)
-src/lib/* : Klien Supabase & utilitas SecureStore
-src/storage/* : Logika penyimpanan lokal
-src/utils/* : Fungsi pembantu (format tanggal, streak, dsb.)