// src/lib/notificationService.ts
import * as Notifications from "expo-notifications";
import { AndroidImportance } from "expo-notifications";
import { Platform } from "react-native";

export const ANDROID_CHANNEL_ID = "default";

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
  try {
    await Notifications.setNotificationChannelAsync(ANDROID_CHANNEL_ID, {
      name: "Pengingat Belajar",
      importance: AndroidImportance.DEFAULT,
      vibrationPattern: [0, 250, 250, 250],
      lightColor: "#162A47",
    });
  } catch (error) {
    // Bug native Expo SDK 58 (expo/expo#53907): setNotificationChannelAsync bisa
    // melempar NullPointerException. Jangan blokir penjadwalan; tanpa channelId,
    // expo-notifications memakai channel fallback "Miscellaneous".
    const message =
      error instanceof Error ? error.message : "Kesalahan native tidak diketahui.";
    console.warn(
      "Gagal menyiapkan kanal notifikasi Android, memakai kanal bawaan:",
      message,
    );
  }
}

// Cek izin dulu; minta hanya jika belum diberikan.
export async function ensureNotificationPermission(): Promise<boolean> {
  const existing = await Notifications.getPermissionsAsync();
  if (existing.status === "granted") return true;
  const requested = await Notifications.requestPermissionsAsync();
  return requested.status === "granted";
}
