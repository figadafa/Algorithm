// src/lib/local/reminders.ts
import * as Notifications from "expo-notifications";
import { ANDROID_CHANNEL_ID, ensureNotificationPermission, setupAndroidChannel } from "../notificationService";
import {
  type DailyTime,
  type ReminderKind,
  clearDailyTime,
  clearNotificationId,
  loadDailyTime,
  loadNotificationId,
  saveDailyTime,
  saveNotificationId,
} from "./storage";

export const STUDY_SESSION_SECONDS = 30 * 60;

// Semua notifikasi membawa data.screen, dipakai untuk routing saat diketuk.
async function prepare(): Promise<boolean> {
  await setupAndroidChannel();
  return ensureNotificationPermission();
}

// trigger: null -> tampil SEGERA.
export async function scheduleInstant(): Promise<boolean> {
  if (!(await prepare())) return false;
  await Notifications.scheduleNotificationAsync({
    content: {
      title: "Algorithm",
      body: "Ini notifikasi instan. Ayo lanjut belajar!",
      data: { screen: "/learn" },
    },
    trigger: null,
  });
  return true;
}

// TIME_INTERVAL: tampil sekali setelah N detik (repeats: false).
export async function scheduleAfterSeconds(seconds: number): Promise<boolean> {
  if (!(await prepare())) return false;
  await Notifications.scheduleNotificationAsync({
    content: {
      title: "Algorithm",
      body: `Notifikasi ini dijadwalkan ${seconds} detik yang lalu.`,
      data: { screen: "/learn" },
    },
    trigger: {
      type: Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL,
      seconds,
      repeats: false,
      channelId: ANDROID_CHANNEL_ID,
    },
  });
  return true;
}

// DAILY: berulang tiap hari pada hour:minute. Hanya satu pengingat aktif per user.
export async function scheduleDailyReminder(userId: string, time: DailyTime): Promise<boolean> {
  if (!(await prepare())) return false;
  await disableDailyReminder(userId); // jadwal lama dibatalkan dulu
  const id = await Notifications.scheduleNotificationAsync({
    content: {
      title: "Waktunya belajar algoritma",
      body: "Jaga streak-mu hari ini. Satu sesi singkat sudah cukup!",
      data: { screen: "/" },
    },
    trigger: {
      type: Notifications.SchedulableTriggerInputTypes.DAILY,
      hour: time.hour,
      minute: time.minute,
      channelId: ANDROID_CHANNEL_ID,
    },
  });
  await saveNotificationId(userId, "dailyReminder", id);
  await saveDailyTime(userId, time);
  return true;
}

export async function disableDailyReminder(userId: string): Promise<void> {
  const id = await loadNotificationId(userId, "dailyReminder");
  if (id) await Notifications.cancelScheduledNotificationAsync(id);
  await clearNotificationId(userId, "dailyReminder");
  await clearDailyTime(userId);
}

// Sesi belajar: ID WAJIB disimpan supaya bisa dibatalkan (Codelab 2).
export async function startStudySession(userId: string, seconds: number): Promise<boolean> {
  if (!(await prepare())) return false;
  await cancelStudySession(userId); // satu sesi aktif saja
  const id = await Notifications.scheduleNotificationAsync({
    content: {
      title: "Sesi belajar selesai",
      body: "Waktu habis. Catat progresmu di Learn.",
      data: { screen: "/learn" },
    },
    trigger: {
      type: Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL,
      seconds,
      repeats: false,
      channelId: ANDROID_CHANNEL_ID,
    },
  });
  await saveNotificationId(userId, "studySession", id);
  return true;
}

// Batalkan HANYA notifikasi sesi (lewat ID), bukan cancelAll.
export async function cancelStudySession(userId: string): Promise<boolean> {
  const id = await loadNotificationId(userId, "studySession");
  if (!id) return false;
  await Notifications.cancelScheduledNotificationAsync(id);
  await clearNotificationId(userId, "studySession");
  return true;
}

async function isScheduled(id: string | null): Promise<boolean> {
  if (!id) return false;
  const all = await Notifications.getAllScheduledNotificationsAsync();
  return all.some((n) => n.identifier === id);
}

export async function getReminderState(userId: string): Promise<{
  daily: DailyTime | null;
  sessionActive: boolean;
}> {
  const kind = (k: ReminderKind) => loadNotificationId(userId, k);
  const [dailyId, sessionId, time] = await Promise.all([
    kind("dailyReminder"),
    kind("studySession"),
    loadDailyTime(userId),
  ]);
  const dailyActive = await isScheduled(dailyId);
  const sessionActive = await isScheduled(sessionId);
  if (!sessionActive && sessionId) await clearNotificationId(userId, "studySession");
  return { daily: dailyActive ? time : null, sessionActive };
}