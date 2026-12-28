# Modul 6 — Notifikasi Lokal

Modul ini mendokumentasikan penggunaan `expo-notifications` untuk pengingat belajar yang dijadwalkan langsung pada perangkat. Pengiriman tidak memerlukan token push, Expo Push Service, atau server tambahan.

[← Kembali ke README utama](../README.md)

## Tujuan dan penerapan

Aplikasi menyediakan notifikasi lokal untuk:

- Menampilkan notifikasi instan dan notifikasi uji beberapa detik kemudian.
- Menjadwalkan pengingat belajar harian.
- Mengakhiri sesi belajar dengan notifikasi setelah waktu yang ditentukan.
- Membuka halaman terkait ketika pengguna mengetuk notifikasi.

## Alur kode

1. `src/lib/notificationService.ts` memasang handler notifikasi saat modul dimuat, menyiapkan channel Android dengan importance `DEFAULT`, dan meminta izin jika belum diberikan.
2. `src/lib/local/reminders.ts` membuat notifikasi melalui `scheduleNotificationAsync`. Setiap notifikasi membawa `data.screen` untuk menentukan halaman tujuan.
3. ID jadwal dan waktu pengingat disimpan melalui AsyncStorage di `src/lib/local/storage.ts`, sehingga aplikasi dapat memuat kembali statusnya setelah dibuka ulang.
4. `src/app/(app)/local.tsx` menampilkan kontrol uji, pengingat harian, dan sesi belajar. Error izin atau penjadwalan ditampilkan kepada pengguna.
5. `src/app/_layout.tsx` menerima notifikasi saat aplikasi foreground, background, atau dibuka dari notifikasi. Tujuan dinavigasikan oleh `src/lib/dispatcher.ts` setelah sesi pengguna siap.
6. Dispatcher memvalidasi rute yang diizinkan sebelum navigasi; payload tidak valid kembali ke halaman Beranda.

## Alur demonstrasi di perangkat

1. Jalankan aplikasi pada perangkat dan izinkan notifikasi.
2. Masuk ke **Profil → Pengingat belajar**.
3. Tekan **Notifikasi instan** dan tunjukkan notifikasi yang muncul.
4. Tekan **Ingatkan 5 detik lagi**; aplikasi boleh dipindahkan ke background untuk menunjukkan notifikasi terjadwal.
5. Atur pengingat harian atau mulai sesi belajar, lalu tutup dan buka kembali aplikasi. Status jadwal dimuat kembali.
6. Ketuk notifikasi dan pastikan aplikasi membuka halaman tujuan setelah sesi login siap.

Jika dependensi native Expo berubah, development build harus dibangun ulang dan dipasang kembali di perangkat agar versi modul Android selaras dengan JavaScript aplikasi.

## Batasan

Notifikasi dikirim oleh sistem operasi dari perangkat yang sama. Modul ini tidak mendaftarkan token Expo dan tidak mengirim notifikasi ke perangkat lain.
