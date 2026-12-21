// src/lib/notificationService.ts
import Constants from "expo-constants";
import * as Device from "expo-device";
import * as Notifications from "expo-notifications";
import { AndroidImportance } from "expo-notifications";
import { Platform } from "react-native";

export const ANDROID_CHANNEL_ID = "default";

export type PushRegistrationResult =
  | { ok: true; token: string }
  | {
      ok: false;
      reason: "not-device" | "permission-denied" | "no-project-id" | "error";
      message: string;
    };

// Dipanggil di level modul (di luar komponen): tanpa ini, iOS/Android
// membisukan banner saat aplikasi sedang di foreground.
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowBanner: true,
    shouldShowList: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

// Android 8+ mewajibkan channel. Aman dipanggil berulang kali.
export async function setupAndroidChannel(): Promise<void> {
  if (Platform.OS !== "android") return;
  await Notifications.setNotificationChannelAsync(ANDROID_CHANNEL_ID, {
    name: "Pengingat Belajar",
    importance: AndroidImportance.MAX,
    vibrationPattern: [0, 250, 250, 250],
    lightColor: "#162A47",
    sound: "default",
  });
}

// Cek izin dulu; minta hanya jika belum granted. Dipakai notifikasi lokal & push.
export async function ensureNotificationPermission(): Promise<boolean> {
  const existing = await Notifications.getPermissionsAsync();
  if (existing.status === "granted") return true;
  const requested = await Notifications.requestPermissionsAsync();
  return requested.status === "granted";
}

export async function registerForPushNotificationsAsync(): Promise<PushRegistrationResult> {
  // 1. Emulator tidak punya token push yang valid.
  if (!Device.isDevice) {
    return {
      ok: false,
      reason: "not-device",
      message: "Gunakan perangkat fisik. Emulator tidak bisa menghasilkan token push.",
    };
  }

  try {
    // 2. Channel Android harus ada SEBELUM meminta token.
    await setupAndroidChannel();

    // 3. Izin pengguna.
    const granted = await ensureNotificationPermission();
    if (!granted) {
      return {
        ok: false,
        reason: "permission-denied",
        message: "Izin notifikasi ditolak. Aktifkan lewat pengaturan perangkat.",
      };
    }

    // 4. projectId dibutuhkan Expo Push Service untuk membuat token.
    const projectId: string | undefined =
      Constants.expoConfig?.extra?.eas?.projectId ?? Constants.easConfig?.projectId;
    if (!projectId) {
      return {
        ok: false,
        reason: "no-project-id",
        message: "projectId tidak ditemukan. Isi extra.eas.projectId di app.json (jalankan `eas init`).",
      };
    }

    // 5. Ambil ExponentPushToken.
    const { data } = await Notifications.getExpoPushTokenAsync({ projectId });
    return { ok: true, token: data };
  } catch (error) {
    return {
      ok: false,
      reason: "error",
      message: error instanceof Error ? error.message : "Gagal mengambil token push.",
    };
  }
}