// src/lib/local/storage.ts
// Menyimpan ID notifikasi terjadwal per user, supaya pembatalan tetap bisa
// dilakukan setelah aplikasi ditutup lalu dibuka lagi.
import AsyncStorage from "@react-native-async-storage/async-storage";

export type ReminderKind = "dailyReminder" | "studySession";

const idKey = (userId: string, kind: ReminderKind) => `@local_notif_id:${userId}:${kind}`;
const timeKey = (userId: string) => `@local_notif_daily_time:${userId}`;

export async function saveNotificationId(userId: string, kind: ReminderKind, id: string) {
  await AsyncStorage.setItem(idKey(userId, kind), id);
}

export async function loadNotificationId(userId: string, kind: ReminderKind): Promise<string | null> {
  return AsyncStorage.getItem(idKey(userId, kind));
}

export async function clearNotificationId(userId: string, kind: ReminderKind) {
  await AsyncStorage.removeItem(idKey(userId, kind));
}

export interface DailyTime {
  hour: number;
  minute: number;
}

export async function saveDailyTime(userId: string, time: DailyTime) {
  await AsyncStorage.setItem(timeKey(userId), JSON.stringify(time));
}

export async function loadDailyTime(userId: string): Promise<DailyTime | null> {
  const raw = await AsyncStorage.getItem(timeKey(userId));
  if (!raw) return null;
  try {
    const parsed: unknown = JSON.parse(raw);
    if (
      typeof parsed === "object" &&
      parsed !== null &&
      "hour" in parsed &&
      "minute" in parsed &&
      typeof parsed.hour === "number" &&
      typeof parsed.minute === "number"
    ) {
      return { hour: parsed.hour, minute: parsed.minute };
    }
  } catch {
    // data rusak -> anggap tidak ada
  }
  return null;
}

export async function clearDailyTime(userId: string) {
  await AsyncStorage.removeItem(timeKey(userId));
}