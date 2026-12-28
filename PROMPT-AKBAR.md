# Prompt Akbar — Modul 6 (Push Jarak Jauh/Uji Token + Routing Notifikasi)

Bobot: 10% + 15% = 25%. Branch: `akbar`. **Mulai setelah Figa push** `notificationService.ts` dan dependensi (`git pull origin Figa` atau tunggu merge). Kalau belum, pakai stub di Langkah 0.

File milikmu (jangan sentuh `local.tsx`, `src/lib/local/*`, `notificationService.ts`, `app.json`, `package.json`):
- `src/app/(app)/push.tsx`
- `src/app/_layout.tsx`
- `src/lib/dispatcher.ts`

> Di repo ini halaman ada di grup `(app)`, jadi lokasinya `src/app/(app)/push.tsx`. Satu-satunya tambahan di luar daftar: satu baris tautan ke `/push` dan `/local` di `profile.tsx`, lakukan **terakhir** setelah semua merge, supaya ada jalan membuka layar tanpa BottomNav (BottomNav jangan diubah).

Aturan modul: jangan minta AI menyelesaikan seluruh codelab sekaligus; Codelab 3 tidak punya contoh PSD, jadi PSD-nya kamu tulis sendiri (Prompt 2). Simpan prompt yang kamu pakai untuk Vibe Coding Reflection.

---

## Kontrak dari Figa (kamu hanya memakai, tidak mengubah)

```ts
// src/lib/notificationService.ts
export const ANDROID_CHANNEL_ID = "default";
export type PushRegistrationResult =
  | { ok: true; token: string }
  | { ok: false; reason: "not-device" | "permission-denied" | "no-project-id" | "error"; message: string };
export async function registerForPushNotificationsAsync(): Promise<PushRegistrationResult>;
```
Payload notifikasi: `{ screen: string, params?: Record<string,string> }`. File tersebut juga memanggil `setNotificationHandler` di level modul; `_layout.tsx` kamu harus meng-import-nya (`import "@/lib/notificationService"`) supaya handler aktif sejak awal.

## Langkah 0 — Persiapan

```bash
git checkout -b akbar
git pull origin Figa     # ambil notificationService.ts + expo-notifications + expo-clipboard
npm ci
```
Kalau Figa belum push, buat stub sementara `src/lib/notificationService.ts` yang mengembalikan `{ ok:false, reason:"error", message:"stub" }` dan **jangan di-commit**.

---

## Prompt 1 — Pahami lifecycle (analisis)

```
Saya mengerjakan Modul 6 (Push Notification) di proyek Expo "Algorithm" (e-learning algoritma).
Stack: Expo ~58, expo-router dengan typed routes, route group (auth) dan (app), TypeScript strict, alias "@/" = "src/".

Baca: src/app/_layout.tsx (ada route guard AuthContext: tanpa user di luar (auth) -> router.replace("/login"),
user di (auth) -> router.replace("/")), src/components/BottomNav.tsx (daftar route yang ada), dan tipe di
node_modules/expo-notifications untuk addNotificationReceivedListener, addNotificationResponseReceivedListener,
getLastNotificationResponseAsync, dan apakah ada clearLastNotificationResponse / useLastNotificationResponse di versi terpasang.

Jelaskan, tanpa menulis kode:
1. Tiga kondisi aplikasi (foreground, background, killed/cold start) dan listener mana yang aktif di tiap kondisi.
2. Risiko double-handling: pada cold start apakah respons yang sama bisa diproses oleh getLastNotificationResponseAsync
   DAN listener ketukan? Bagaimana cara mencegahnya (mis. mencatat request.identifier yang sudah diproses)?
3. Masalah interaksi dengan route guard: kalau notifikasi diketuk saat app mati dan user belum login/session masih dipulihkan,
   router.push langsung akan ditimpa redirect ke /login. Apa strateginya?
4. Kenapa data.screen dari server tidak boleh langsung dipercaya untuk router.push.
```

## Prompt 2 — PSD routing (kamu yang tulis; AI hanya mengkritik)

```
Ini spesifikasi saya untuk routeToMissionScreen. Kritik celahnya, jangan tulis kode dulu.

Perilaku:
- Fungsi di src/lib/dispatcher.ts: routeToMissionScreen(data: unknown, router: Router): void
  (Router dari expo-router). Dipanggil dari _layout.tsx pada tiga kondisi: cold start, foreground, dan ketukan baki.
- Baca data.screen (string) dan data.params. Kalau data bukan objek / screen tidak ada / tidak valid -> router.push("/") (Home).
- Daftar route yang diizinkan (whitelist) sesuai app: "/", "/learn", "/achievement", "/profile", "/helpdemo", "/push", "/local",
  dan pola "/course/<id>" (id hanya huruf/angka/-/_). Selain itu -> Home.
- Tidak ada `as any`; buat helper isAllowedRoute(screen): screen is Href dan tipe NotificationData { screen?: string; params?: Record<string,string> }.
- Kalau user belum login (guard belum selesai): simpan tujuan di ref "pending" di _layout, jalankan setelah user ada dan loading selesai.
- Satu respons notifikasi hanya diproses sekali (cek identifier).
- Listener di-remove di cleanup useEffect.
- Foreground "received" HANYA mencatat (console.log / state), tidak menavigasi — navigasi hanya saat diketuk.

Apa yang kurang atau bertabrakan dengan route guard di _layout.tsx saat ini?
```

## Prompt 3 — `dispatcher.ts` dulu, murni dan mudah diuji

```
Implementasikan src/lib/dispatcher.ts sesuai spesifikasi yang sudah kita sepakati (fungsi murni tanpa side effect selain memanggil router).
Ekspor: NotificationData, isAllowedRoute, routeToMissionScreen.
Tambahkan 6 contoh uji sebagai komentar di bagian bawah file (input -> route yang diharapkan), termasuk: data null, screen "/learn",
screen "/course/3", screen "https://evil.com", screen "/tidak-ada", params kosong.
Jangan menyentuh file lain. Jalankan `npx tsc --noEmit`.
```

## Prompt 4 — `_layout.tsx` (ubah seminimal mungkin)

```
Ubah src/app/_layout.tsx HANYA di dalam RootLayoutContent: tambahkan useEffect untuk lifecycle notifikasi.
Pertahankan seluruh route guard, overlay, dan provider yang ada tanpa mengubah perilakunya.
Tambahkan:
1. import "@/lib/notificationService" (efek samping: handler aktif).
2. Cold start: getLastNotificationResponseAsync().then(...) satu kali.
3. addNotificationReceivedListener (foreground: log saja).
4. addNotificationResponseReceivedListener (ketukan: arahkan lewat routeToMissionScreen).
5. Pending target: kalau loading atau !user, simpan di useRef; efek terpisah menjalankannya begitu user siap dan sudah tidak di grup (auth).
6. Dedupe lewat Set/ref identifier respons yang sudah diproses.
7. Cleanup: subscription.remove() untuk kedua listener.
Tunjukkan diff-nya saja, bukan seluruh file, dan jelaskan di bagian mana tiap kondisi (foreground/background/cold start) ditangani.
```

## Prompt 5 — `push.tsx` (layar token & uji)

```
Buat src/app/(app)/push.tsx. Gunakan useTheme(), globalStyles, useSafeAreaInsets seperti layar lain di src/app/(app).
Isi:
- Tombol "Daftarkan perangkat" memanggil registerForPushNotificationsAsync() dari "@/lib/notificationService".
- State: token (string | null), loading, status (idle | success | error) + pesan; tampilkan pesan sesuai result.reason
  (not-device, permission-denied, no-project-id, error) dalam bahasa Indonesia yang jelas. Tidak boleh crash di emulator.
- Token ditampilkan dalam kotak yang bisa dipilih + tombol "Salin Token" (expo-clipboard setStringAsync, beri umpan balik "Tersalin").
- Panel "Cara uji": langkah singkat membuka https://expo.dev/notifications (tombol buka lewat Linking/expo-web-browser yang sudah terpasang),
  dan contoh Data JSON yang sudah benar untuk app ini: {"screen":"/learn"} dan {"screen":"/course/1"}.
- Tombol/ikon jangan memakai warna hardcode.
Jangan menyentuh file lain. Jalankan `npx tsc --noEmit` dan `npm run lint`.
```

## Prompt 6 — Audit (wajib)

```
Review sebagai reviewer skeptis, beri nomor baris:
1. Apakah ada jalur di mana satu ketukan notifikasi menavigasi dua kali (cold start + listener)?
2. Apakah ketukan saat belum login berakhir di /login lalu hilang, atau tujuan tetap dijalankan setelah login?
3. Apakah screen dari payload bisa memicu route di luar whitelist?
4. Apakah semua subscription di-remove? Apakah ada listener yang terdaftar ulang tiap render?
5. Apakah route guard di _layout.tsx berubah perilakunya?
6. Apakah ada `as any` atau API yang tidak ada di tipe expo-notifications terpasang?
Jangan perbaiki sebelum saya setuju.
```

---

## Uji manual (pakai HP fisik, ini yang dinilai di 10% + 15%)

| # | Skenario | Hasil yang benar |
|---|---|---|
| 1 | Buka `/push`, ketuk daftarkan | `ExponentPushToken[...]` muncul, bisa disalin |
| 2 | Kirim lewat expo.dev/notifications, data `{"screen":"/learn"}`, app foreground | banner muncul, **tidak** pindah sendiri |
| 3 | Sama, app background, ketuk banner | app terbuka di Learn |
| 4 | Sama, app dimatikan (swipe), ketuk banner | app mulai dan berakhir di Learn (cold start) |
| 5 | Sama, tapi logout dulu lalu ketuk | login dulu, setelah login diarahkan ke Learn |
| 6 | Data `{"screen":"/tidak-ada"}` atau tanpa screen | Home |
| 7 | Data `{"screen":"/course/1"}` | halaman course 1 |

Catatan: apakah push Android jalan di Expo Go atau butuh development build tergantung SDK; cek dokumentasi Expo untuk SDK 58 sebelum kaget kalau token/pengiriman gagal. Setelah merge: regenerate typed routes dengan `npx expo start -c` agar `/push` dan `/local` dikenali.

## Pertanyaan yang harus bisa kamu jawab di demo

1. Apa beda `addNotificationReceivedListener`, `addNotificationResponseReceivedListener`, dan `getLastNotificationResponseAsync`?
2. Kenapa cold start butuh cara sendiri? Apa yang terjadi kalau hanya memakai listener?
3. Kenapa `.remove()` wajib di cleanup?
4. Kenapa `data.screen` divalidasi? Apa yang bisa terjadi tanpa whitelist?
5. Bagaimana alur token: izin -> channel -> projectId -> Expo Push Server -> perangkat?
6. Kenapa Home dipilih sebagai tujuan fallback, dan bagaimana kode menanganinya?
7. Live-code yang mungkin diminta: tambah route baru ke whitelist, ubah fallback, atau kirim `params` ke `/course/[id]`.

## Bahan Vibe Coding Reflection

Strategi: analisis lifecycle -> PSD sendiri -> fungsi murni dulu (`dispatcher.ts`) -> integrasi `_layout` -> audit. Prompt utama: Prompt 2 dan 4. Evaluasi: 7 skenario uji di atas dan tipe di `node_modules`. Debugging: catat satu kesalahan AI (misalnya navigasi ganda atau tujuan hilang karena route guard) dan bagaimana ketemunya. Pemahaman: jelaskan `routeToMissionScreen` dengan alur Notification -> Response -> Payload -> screen -> whitelist -> Router.
