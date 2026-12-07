# Rubrik Modul 4 — Auth, Route Guard, dan Realtime Session

Dokumen ini menjelaskan pemenuhan rubrik berdasarkan kondisi repository saat ini.

## Ringkasan penilaian

Rubrik pokok terdiri atas **60% dari penilaian Assignment**. Komponen di bawah berjumlah 60 poin berdasarkan bobot rubrik yang diberikan:

| Kriteria                                                        |   Bobot | Status                              | Poin terdokumentasi |
| --------------------------------------------------------------- | ------: | ----------------------------------- | ------------------: |
| Secure Token Storage                                            |      5% | Terpenuhi                           |                   5 |
| Supabase Auth Flow (Sign Up, Sign In, Sign Out, Loading States) |     10% | Terpenuhi                           |                  10 |
| Global AuthContext & Realtime Session Subscription              |      5% | Terpenuhi                           |                   5 |
| Route Protection Guards                                         |      5% | Terpenuhi                           |                   5 |
| Answer Question                                                 |     15% | Belum dapat dinilai dari repository |         0 sementara |
| Completing Challenge dengan live code 5 menit                   |     20% | Belum ditemukan                     |                   0 |
| **Total terbukti dari repository**                              | **60%** |                                     |           **25/60** |

Perlu dibedakan:

- **25 poin** dapat dibuktikan dari kode.
- **15 poin Answer Question** dinilai saat presentasi atau wawancara, bukan hanya dari kode.
- **20 poin Completing Challenge** memerlukan demonstrasi fitur challenge yang belum tersedia.

## 1. Secure Token Storage — 5%

### Maksud kriteria

Kriteria ini menilai apakah token atau sesi autentikasi tidak disimpan sembarangan. Pada aplikasi React Native yang menggunakan Supabase, data sesi sebaiknya disimpan melalui penyimpanan aman seperti Expo SecureStore. Untuk web, penyimpanan browser dapat digunakan sebagai fallback.

### Status

**Terpenuhi.**

### Bukti kode

- Pembuatan adapter SecureStore untuk Supabase:
  - [src/lib/supabase.ts](src/lib/supabase.ts:14) membuat `ExpoSecureStoreAdapter`.
  - [src/lib/supabase.ts](src/lib/supabase.ts:22) memasang adapter pada `storage`.
  - [src/lib/supabase.ts](src/lib/supabase.ts:23) mengaktifkan `autoRefreshToken`.
  - [src/lib/supabase.ts](src/lib/supabase.ts:24) mengaktifkan `persistSession`.
- Operasi penyimpanan aman:
  - [src/lib/secureStorage.ts](src/lib/secureStorage.ts:4) membaca item.
  - [src/lib/secureStorage.ts](src/lib/secureStorage.ts:9) memakai `SecureStore.getItemAsync` pada native.
  - [src/lib/secureStorage.ts](src/lib/secureStorage.ts:17) menyimpan item.
  - [src/lib/secureStorage.ts](src/lib/secureStorage.ts:22) memakai `SecureStore.setItemAsync` pada native.
  - [src/lib/secureStorage.ts](src/lib/secureStorage.ts:30) menghapus item.
- Implementasi web fallback:
  - [src/lib/secureStorage.ts](src/lib/secureStorage.ts:6) menggunakan `localStorage` untuk web.
  - [src/lib/secureStorage.ts](src/lib/secureStorage.ts:19) menyimpan ke `localStorage`.
  - [src/lib/secureStorage.ts](src/lib/secureStorage.ts:32) menghapus dari `localStorage`.

## 2. Supabase Auth Flow — 10%

### Maksud kriteria

Kriteria ini menilai seluruh alur autentikasi:

- **Sign Up**: membuat akun baru.
- **Sign In**: masuk dengan email dan password.
- **Sign Out**: mengakhiri sesi pengguna.
- **Loading states**: memberi indikasi proses autentikasi sedang berjalan.
- **Validasi**: mencegah input yang tidak valid.

### Status

**Terpenuhi.**

### Bukti kode

- Validasi email, password, dan nama panggilan:
  - [src/lib/auth.ts](src/lib/auth.ts:9) menyediakan `validateCredentials`.
- Pendaftaran:
  - [src/lib/auth.ts](src/lib/auth.ts:30) menyediakan `registerUser`.
  - [src/lib/auth.ts](src/lib/auth.ts:43) memanggil `supabase.auth.signUp`.
- Login:
  - [src/lib/auth.ts](src/lib/auth.ts:72) menyediakan `loginUser`.
  - [src/lib/auth.ts](src/lib/auth.ts:82) memanggil `supabase.auth.signInWithPassword`.
- Logout:
  - [src/lib/auth.ts](src/lib/auth.ts:100) menyediakan `logoutUser`.
  - [src/lib/auth.ts](src/lib/auth.ts:102) memanggil `supabase.auth.signOut`.
- UI login dan daftar:
  - [src/app/(auth)/login.tsx](<src/app/(auth)/login.tsx:20>) mendeklarasikan state layar.
  - [src/app/(auth)/login.tsx](<src/app/(auth)/login.tsx:33>) memproses submit autentikasi.
- Loading state:
  - [src/app/(auth)/login.tsx](<src/app/(auth)/login.tsx:38>) memanggil validasi sebelum proses.
  - [src/app/(app)/profile.tsx](<src/app/(app)/profile.tsx:26>) menyediakan state `signingOut`.
  - [src/app/(app)/profile.tsx](<src/app/(app)/profile.tsx:28>) memanggil proses sign out.
- Informasi akun dan sign out:
  - [src/app/(app)/profile.tsx](<src/app/(app)/profile.tsx:17>) mengambil user dari `AuthContext`.
  - [src/app/(app)/profile.tsx](<src/app/(app)/profile.tsx:20>) membaca callsign, email, dan role.

## 3. Global AuthContext & Realtime Session Subscription — 5%

### Maksud kriteria

**Global AuthContext** berarti informasi autentikasi seperti:

- `user`
- `session`
- `loading`

dibagikan ke seluruh aplikasi melalui React Context.

**Realtime Session Subscription** berarti aplikasi membuat Supabase Realtime channel untuk memantau atau membagikan status session. Pada implementasi ini, Realtime digunakan untuk Presence: melihat pengguna yang sedang online beserta status subscription channel.

### Status

**Terpenuhi.**

### Bukti kode

- Interface global context:
  - [src/context/AuthContext.tsx](src/context/AuthContext.tsx:6) mendefinisikan `AuthContextValue`.
  - [src/context/AuthContext.tsx](src/context/AuthContext.tsx:14) menambahkan `realtimeStatus`.
  - [src/context/AuthContext.tsx](src/context/AuthContext.tsx:15) menambahkan `onlineUsers`.
- Provider global:
  - [src/context/AuthContext.tsx](src/context/AuthContext.tsx:20) mendefinisikan `AuthProvider`.
- Pemulihan dan pemantauan sesi:
  - [src/context/AuthContext.tsx](src/context/AuthContext.tsx:34) mendengarkan `onAuthStateChange`.
  - [src/context/AuthContext.tsx](src/context/AuthContext.tsx:43) memulihkan sesi melalui `getSession`.
- Realtime Presence:
  - [src/context/AuthContext.tsx](src/context/AuthContext.tsx:68) membuat subscription saat user login.
  - [src/context/AuthContext.tsx](src/context/AuthContext.tsx:71) menentukan nama channel.
  - [src/context/AuthContext.tsx](src/context/AuthContext.tsx:72) mengaktifkan konfigurasi Presence.
  - [src/context/AuthContext.tsx](src/context/AuthContext.tsx:85) mendaftarkan event Presence `sync`.
  - [src/context/AuthContext.tsx](src/context/AuthContext.tsx:93) memanggil `subscribe` untuk memantau status channel.
  - [src/context/AuthContext.tsx](src/context/AuthContext.tsx:96) mengubah status menjadi `SUBSCRIBED`.
  - [src/context/AuthContext.tsx](src/context/AuthContext.tsx:97) memanggil `channel.track` untuk menandai pengguna online.
  - [src/context/AuthContext.tsx](src/context/AuthContext.tsx:112) menghentikan Presence saat cleanup.
  - [src/context/AuthContext.tsx](src/context/AuthContext.tsx:113) menghapus channel melalui `removeChannel`.
- Penggunaan context:
  - [src/context/AuthContext.tsx](src/context/AuthContext.tsx:117) menyimpan nilai context dengan `useMemo`.
  - [src/context/AuthContext.tsx](src/context/AuthContext.tsx:128) menyediakan hook `useAuth`.

Nilai yang dapat diakses komponen lain:

```tsx
const { user, session, loading, realtimeStatus, onlineUsers } = useAuth();
```

## 4. Route Protection Guards — 5%

### Maksud kriteria

Route Protection Guards memastikan halaman login tidak dapat diakses sembarangan oleh pengguna yang belum login dan halaman aplikasi tidak dapat dibuka tanpa autentikasi.

### Status

**Terpenuhi.**

### Bukti kode

- Pembagian route auth dan protected:
  - [src/app/\_layout.tsx](src/app/_layout.tsx:14) mengambil user dan loading dari `AuthContext`.
  - [src/app/\_layout.tsx](src/app/_layout.tsx:18) mendeteksi apakah route berada di grup `(auth)`.
- Kondisi redirect:
  - [src/app/\_layout.tsx](src/app/_layout.tsx:22) menghitung apakah redirect diperlukan.
- Effect guard:
  - [src/app/\_layout.tsx](src/app/_layout.tsx:27) tidak melakukan redirect saat sesi sedang dipulihkan.
  - [src/app/\_layout.tsx](src/app/_layout.tsx:33) mengembalikan pengguna tanpa sesi ke `/login`.
  - [src/app/\_layout.tsx](src/app/_layout.tsx:39) mengarahkan pengguna login yang masih berada di grup auth ke `/`.
- Loading dan navigation:
  - [src/app/\_layout.tsx](src/app/_layout.tsx:43) tetap merender Stack saat proses guard.
  - [src/app/\_layout.tsx](src/app/_layout.tsx:55) menampilkan BottomNav hanya kepada pengguna yang sudah login.
- Sign out mengubah state user menjadi `null`, sehingga route guard otomatis mengunci halaman protected.

## 5. Answer Question — 15%

### Maksud kriteria

Kriteria ini dinilai berdasarkan kemampuan mahasiswa menjawab pertanyaan dosen atau penguji mengenai:

- Konsep autentikasi.
- Cara kerja Supabase session.
- Perbedaan server state dan client state.
- Penyimpanan token.
- Route guard.
- Penggunaan context dan Realtime.
- Alur sign up, sign in, dan sign out.

### Status

**Belum dapat dinilai hanya dari repository.**

Kriteria ini merupakan penilaian performa lisan atau presentasi, bukan fitur yang dapat dilihat dari source code. Mahasiswa dapat mempersiapkan jawaban dengan membaca [src/context/AuthContext.tsx](src/context/AuthContext.tsx:20), [src/lib/auth.ts](src/lib/auth.ts:9), [src/lib/supabase.ts](src/lib/supabase.ts:14), dan [src/app/\_layout.tsx](src/app/_layout.tsx:14).

### jawaban singkat

> “Aplikasi menggunakan Supabase untuk sign up, sign in, dan sign out. Saat aplikasi dibuka, `AuthContext` memulihkan sesi menggunakan `getSession()` dan mendengarkan perubahan login melalui `onAuthStateChange()`. Informasi user, session, dan loading dibagikan ke screen lewat context.
>
> Pada aplikasi mobile, sesi disimpan dengan Expo SecureStore; pada web digunakan `localStorage`. Supabase mengelola autentikasi dan data di server, sedangkan client state menyimpan informasi yang dibutuhkan UI, seperti user aktif dan status loading. Route guard mengarahkan pengguna yang belum login ke halaman login, dan mengarahkan pengguna yang sudah login ke halaman utama jika mereka membuka halaman auth. Realtime Presence menandai pengguna yang aktif dan memperbarui daftar pengguna online; channel dibersihkan saat subscription dilepas.”

### Jika ditanya per istilah

- **Supabase session:** informasi sesi yang dipulihkan saat aplikasi mulai dan diperbarui saat status autentikasi berubah.
- **Server state vs client state:** server state dikelola Supabase; client state adalah informasi di aplikasi yang membantu menampilkan UI dan mengatur navigasi.
- **Secure token storage:** SecureStore dipakai pada native, sedangkan web menggunakan localStorage.
- **Route guard:** pemeriksaan user dan route di root layout sebelum pengguna masuk ke halaman auth atau halaman aplikasi.
- **Context:** satu sumber state autentikasi yang dapat digunakan screen melalui `useAuth()`.
- **Realtime Presence:** Supabase Realtime channel yang melaporkan siapa yang sedang aktif/online; ini berbeda dari listener perubahan auth `onAuthStateChange()`.
- **Alur auth:** sign up membuat akun, sign in membuat sesi login, dan sign out mengakhiri sesi lalu route guard mengarahkan kembali ke login.

## 6. Completing Challenge — live code 5 menit — 20%

### Maksud kriteria

Kriteria ini menilai penyelesaian tantangan pemrograman singkat yang diberikan dosen atau penguji, biasanya bersifat:

- Live coding sekitar 5 menit.
- Implementasi fitur tambahan.
- Modifikasi repository secara langsung.
- Kemampuan menjelaskan keputusan implementasi.

### Status

**Belum dapat dinilai sebagai fitur repository.**

Tidak ditemukan implementasi quiz, soal, jawaban, timer lima menit, penyimpanan hasil, atau proses submission. Struktur `learning_tasks` saat ini hanya mendukung tugas dengan:

- `title`
- `xp_points`
- `status`
- `created_at`

Bukti tabel dan CRUD dasar:

- [supabase/schema.sql](supabase/schema.sql:1) membuat tabel `learning_tasks`.
- [supabase/schema.sql](supabase/schema.sql:14) mengaktifkan Row Level Security.
- [supabase/schema.sql](supabase/schema.sql:22) membuat policy berdasarkan `auth.uid`.
- [src/lib/learningTasks.ts](src/lib/learningTasks.ts:16) mengambil tugas.
- [src/lib/learningTasks.ts](src/lib/learningTasks.ts:29) membuat tugas.
- [src/lib/learningTasks.ts](src/lib/learningTasks.ts:42) memperbarui status.
- [src/lib/learningTasks.ts](src/lib/learningTasks.ts:56) menghapus tugas.

Untuk memenuhi challenge secara teknis, fitur live code sebaiknya memiliki paling sedikit:

1. Satu atau beberapa soal.
2. Timer selama lima menit.
3. Tombol submit atau jawaban.
4. Penilaian skor.
5. Penyimpanan hasil ke Supabase.
6. Loading state dan error handling.

## Komponen pendukung yang juga relevan

### Row Level Security

Maksudnya adalah membatasi akses data database berdasarkan identitas pengguna yang login. Supabase RLS memastikan pengguna hanya dapat membaca atau mengubah data miliknya.

Bukti:

- [supabase/schema.sql](supabase/schema.sql:3) mengisi `user_id` dari `auth.uid`.
- [supabase/schema.sql](supabase/schema.sql:14) mengaktifkan RLS.
- [supabase/schema.sql](supabase/schema.sql:22) membatasi SELECT.
- [supabase/schema.sql](supabase/schema.sql:23) membatasi INSERT.
- [supabase/schema.sql](supabase/schema.sql:24) membatasi UPDATE.
- [supabase/schema.sql](supabase/schema.sql:25) membatasi DELETE.

## Verifikasi otomatis

Hasil validasi terakhir:

- `npx tsc --noEmit`: berhasil.
- `npm run lint`: berhasil, 0 warning dan 0 error.

Catatan: lint membuktikan kualitas compile dan syntax, tetapi tidak membuktikan bahwa fitur challenge atau jawaban presentasi telah tersedia.

## Kesimpulan

Proyek saat ini:

- Memenuhi Secure Token Storage.
- Memenuhi Supabase Auth Flow.
- Memenuhi Global AuthContext dan Realtime Presence.
- Memenuhi Route Protection Guards.
- Belum dapat membuktikan Answer Question dari dokumen atau kode.
- Belum memiliki Completing Challenge 5 menit.

Estimasi nilai yang dapat dibuktikan dari repository adalah **25 dari 60 poin pada komponen rubrik**, dengan 15 poin Answer Question dan 20 poin Challenge yang memerlukan demonstrasi eksternal atau implementasi tambahan.
