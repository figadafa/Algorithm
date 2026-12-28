# Modul 6 — Push Notification Jarak Jauh & Routing Notifikasi

Mata kuliah Pemrograman Mobile, Laboratorium Informatika, Universitas Muhammadiyah Malang  
(Modul versi 3.1, Desember 2026).

Dokumen ini mencatat **apa yang dikerjakan Figa dan Akbar** pada Modul 6 di proyek **Algorithm** (pendaftaran token push Expo, siklus hidup notifikasi, dan pengarahan ketukan notifikasi ke route yang aman).

[← Kembali ke README utama](../../README.md)

## Daftar Isi

1. [Tujuan dan target modul](#1-tujuan-dan-target-modul)
2. [Tim dan pembagian kerja](#2-tim-dan-pembagian-kerja)
3. [Pekerjaan Figa](#3-pekerjaan-figa)
4. [Pekerjaan Akbar](#4-pekerjaan-akbar)
5. [Penerapan materi Modul 6](#5-penerapan-materi-modul-6)
6. [Riwayat commit Modul 6](#6-riwayat-commit-modul-6)

---

## 1. Tujuan dan target modul

**Tujuan:** Memahami alur push notification jarak jauh melalui Expo Push Service serta mengelola respons notifikasi pada tiga kondisi aplikasi (_foreground_, _background_, dan _cold start_) tanpa menimpa route guard yang sudah ada.

**Target:**

- Mendaftarkan perangkat fisik dan menampilkan `ExponentPushToken[...]` yang bisa disalin.
- Memasang `setNotificationHandler` sejak aplikasi dimuat agar banner tetap tampil di _foreground_.
- Membaca payload `{ screen, params }` dan menerjemahkannya ke route lewat fungsi murni `routeToMissionScreen`.
- Mencegah navigasi ganda, menunda tujuan saat pengguna belum login, dan memvalidasi `screen` dengan whitelist.
- Menyediakan panel uji pengiriman notifikasi dari `expo.dev/notifications`.

---

## 2. Tim dan pembagian kerja

| Anggota                            | Akun GitHub | Peran di Modul 6                                                                                                                                      |
| ---------------------------------- | ----------- | ----------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Figa** (Figa Brilliant Daffa)    | `figadafa`  | Menyiapkan `notificationService.ts`, dependensi `expo-notifications` / `expo-clipboard`, channel Android, dan layar notifikasi lokal `/local`.        |
| **Akbar** (Mohamad Akbar Noviandi) | `akbarrt`   | Mengimplementasikan `dispatcher.ts`, integrasi siklus hidup notifikasi di root layout, layar uji token `/push`, tautan profil, dan dokumentasi modul. |

---

## 3. Pekerjaan Figa

- Menambahkan dependensi `expo-notifications` dan `expo-clipboard` ke `package.json` (`ca67e33` - _feat(modul6): notifikasi lokal terjadwal dan pendaftaran token push_).
- Membuat `src/lib/notificationService.ts`:
  - `ANDROID_CHANNEL_ID = "default"` + `setupAndroidChannel()` untuk Android 8 ke atas.
  - `setNotificationHandler` di level modul agar banner/list tetap muncul saat aplikasi aktif.
  - `ensureNotificationPermission()` dan `registerForPushNotificationsAsync()` dengan hasil `{ ok: true, token }` atau `{ ok: false, reason, message }`.
  - Penanganan empat alasan gagal: `not-device`, `permission-denied`, `no-project-id`, dan `error`.
- Mengembangkan layar `src/app/(app)/local.tsx` untuk notifikasi lokal terjadwal dan sesi belajar.

---

## 4. Pekerjaan Akbar

- **`src/lib/dispatcher.ts` (baru):**
  - `NotificationData`, `isAllowedRoute(screen): screen is Href`, dan `routeToMissionScreen(data, router)`.
  - Whitelist statis: `/`, `/learn`, `/achievement`, `/profile`, `/helpdemo`, `/push`, `/local`.
  - Pola dinamis `/course/<id>` dengan `id` hanya `[A-Za-z0-9_-]`.
  - Payload bukan objek, tanpa `screen`, atau di luar whitelist → `router.push("/")` (Home).
  - `params` dibaca defensif (hanya nilai string) dan diteruskan sebagai query pada route statis atau sebagai params pada `/course/[id]`.
  - Enam contoh uji ditulis sebagai komentar di bawah file.
- **`src/app/_layout.tsx` (diubah seminimal mungkin, hanya di `RootLayoutContent`):**
  - `import "@/lib/notificationService"` untuk mengaktifkan handler sejak awal.
  - _Cold start_: `getLastNotificationResponseAsync()` dipanggil sekali saat mount, lalu response dibersihkan dengan `clearLastNotificationResponse()` agar tidak diproses ulang di peluncuran berikutnya.
  - _Foreground_: `addNotificationReceivedListener` hanya `console.log`, tidak menavigasi.
  - Ketukan: `addNotificationResponseReceivedListener` meneruskan payload ke `routeToMissionScreen`.
  - Dedupe berdasarkan `notification.request.identifier` memakai `Set` di `useRef`.
  - Tujuan yang datang saat `loading` / belum login / masih di grup `(auth)` disimpan di `pendingResponse` dan dijalankan oleh efek terpisah setelah `!loading && user && !inAuthGroup`.
  - Kedua subscription di-`remove()` di cleanup; status guard dibaca lewat ref yang diperbarui di effect, sehingga listener tidak terdaftar ulang tiap render.
  - Guard, overlay, provider, dan `BottomNav` tidak diubah perilakunya.
- **`src/app/(app)/push.tsx` (baru):** tombol daftar token, status + pesan bahasa Indonesia per `reason`, kotak token yang bisa dipilih, tombol **Salin Token** (`expo-clipboard`) dengan umpan balik **Tersalin**, serta panel **Cara uji** berisi contoh `{"screen":"/learn"}` dan `{"screen":"/course/1"}` dan tautan ke `expo.dev/notifications`.
- **`src/app/(app)/profile.tsx`:** satu menu baru menuju `/push` (menu `/local` sudah ada sebelumnya). `BottomNav` tidak disentuh.
- **Verifikasi:** `npx tsc --noEmit` dan `npm run lint` lolos. Typed routes di-generate ulang dengan `npx expo start -c` sehingga `/push` dikenal sebagai `Href`.

---

## 5. Penerapan materi Modul 6

### Siklus hidup notifikasi

| Kondisi      | API yang aktif                            | Perlakuan di aplikasi                                                          |
| ------------ | ----------------------------------------- | ------------------------------------------------------------------------------ |
| _Foreground_ | `addNotificationReceivedListener`         | Data hanya dicatat (log). Tidak berpindah halaman.                             |
| _Background_ | `addNotificationResponseReceivedListener` | Ketukan banner diteruskan ke dispatcher.                                       |
| _Cold start_ | `getLastNotificationResponseAsync()`      | Response terakhir dibaca sekali setelah mount, lalu dihapus dari cache native. |

Dedupe memakai `request.identifier` mencegah satu ketukan diproses dua kali bila _cold start_ dan listener sempat bersamaan.

### Alur token

Perangkat fisik → izin notifikasi → channel Android → `projectId` dari `app.json` → `getExpoPushTokenAsync` → Expo Push Server → perangkat. Emulator ditolak lebih awal lewat `Device.isDevice`.

### Routing aman

`data.screen` tidak dipercaya langsung: nilai dibandingkan dengan whitelist sebelum dipanggil `router.push`. URL seperti `https://evil.com` atau `/tidak-ada` jatuh ke Home. Route dinamis `/course/3` diterjemahkan ke `{ pathname: "/course/[id]", params: { id: "3" } }`.

> Catatan implementasi: di Expo Router SDK 58, tipe `Router` yang diekspor adalah router tingkat rendah dengan dua generic. Tipe yang cocok untuk nilai `useRouter()` adalah `ImperativeRouter`, oleh karena itu dispatcher memakai tipe tersebut sebagai parameter.

### Uji manual

| #   | Skenario                                         | Hasil yang benar                              |
| --- | ------------------------------------------------ | --------------------------------------------- |
| 1   | Buka `/push`, ketuk daftarkan                    | `ExponentPushToken[...]` muncul, bisa disalin |
| 2   | Kirim data `{"screen":"/learn"}`, app foreground | Banner muncul, **tidak** pindah sendiri       |
| 3   | Sama, app background, ketuk banner               | App terbuka di Learn                          |
| 4   | Sama, app dimatikan, ketuk banner                | App mulai dan berakhir di Learn               |
| 5   | Sama, tapi logout dulu lalu ketuk                | Login dulu, setelah login diarahkan ke Learn  |
| 6   | Data `{"screen":"/tidak-ada"}` atau tanpa screen | Home                                          |
| 7   | Data `{"screen":"/course/1"}`                    | Halaman course 1                              |

---

## 6. Riwayat commit Modul 6

| Tanggal | Commit       | Penulis | Pesan                                                                                                                      |
| ------- | ------------ | ------- | -------------------------------------------------------------------------------------------------------------------------- |
| Des     | `ca67e33`    | Figa    | feat(modul6): notifikasi lokal terjadwal dan pendaftaran token push                                                        |
| Des     | working tree | Akbar   | feat(modul6): dispatcher routing notifikasi, lifecycle di root layout, layar `/push`, menu profil, dan dokumentasi modul 6 |
