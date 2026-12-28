// src/app/(app)/local.tsx
import { useAuth } from "@/context/AuthContext";
import { BORDER_RADIUS, useTheme } from "@/context/ThemeContext";
import {
  STUDY_SESSION_SECONDS,
  cancelStudySession,
  disableDailyReminder,
  getReminderState,
  scheduleAfterSeconds,
  scheduleDailyReminder,
  scheduleInstant,
  startStudySession,
} from "@/lib/local/reminders";
import { globalStyles } from "@/styles";
import { useCallback, useEffect, useState } from "react";
import { Alert, Pressable, ScrollView, StyleSheet, Switch, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const TEST_SESSION_SECONDS = 20;
const pad = (n: number) => n.toString().padStart(2, "0");

function AppButton({ label, onPress, danger, disabled }: { label: string; onPress: () => void; danger?: boolean; disabled?: boolean }) {
  const { colors } = useTheme();
  return (
    <Pressable
      accessibilityRole="button"
      disabled={disabled}
      onPress={onPress}
      style={[
        styles.button,
        {
          backgroundColor: danger
            ? colors.notificationAction
            : colors.primaryAction,
          opacity: disabled ? 0.6 : 1,
        },
      ]}
    >
      <Text style={styles.buttonText}>{label}</Text>
    </Pressable>
  );
}

function Stepper({ label, value, onChange, max }: { label: string; value: number; onChange: (v: number) => void; max: number }) {
  const { colors } = useTheme();
  return (
    <View style={styles.stepper}>
      <Text style={[styles.stepperLabel, { color: colors.secondary }]}>{label}</Text>
      <View style={styles.stepperRow}>
        <Pressable accessibilityLabel={`Kurangi ${label}`} onPress={() => onChange((value + max) % (max + 1))} style={[styles.stepBtn, { borderColor: colors.border }]}>
          <Text style={{ color: colors.text }}>−</Text>
        </Pressable>
        <Text style={[styles.stepperValue, { color: colors.text }]}>{pad(value)}</Text>
        <Pressable accessibilityLabel={`Tambah ${label}`} onPress={() => onChange((value + 1) % (max + 1))} style={[styles.stepBtn, { borderColor: colors.border }]}>
          <Text style={{ color: colors.text }}>+</Text>
        </Pressable>
      </View>
    </View>
  );
}

export default function LocalNotificationScreen() {
  const insets = useSafeAreaInsets();
  const { colors } = useTheme();
  const { user } = useAuth();
  const userId = user?.id ?? "";

  const [hour, setHour] = useState(19);
  const [minute, setMinute] = useState(0);
  const [dailyActive, setDailyActive] = useState(false);
  const [sessionActive, setSessionActive] = useState(false);
  const [testMode, setTestMode] = useState(true);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  const applyState = useCallback((state: Awaited<ReturnType<typeof getReminderState>>) => {
    setDailyActive(state.daily !== null);
    if (state.daily) {
      setHour(state.daily.hour);
      setMinute(state.daily.minute);
    }
    setSessionActive(state.sessionActive);
  }, []);

  const refresh = useCallback(async () => {
    if (!userId) return;
    applyState(await getReminderState(userId));
  }, [userId, applyState]);

  // setState hanya di dalam callback promise (bukan sinkron di body effect).
  useEffect(() => {
    if (!userId) return;
    let active = true;
    getReminderState(userId)
      .then((state) => {
        if (active) applyState(state);
      })
      .catch((error) => {
        console.error("[reminders] failed to load reminder state", error);
        if (active) setMessage("Gagal memuat status pengingat.");
      });
    return () => {
      active = false;
    };
  }, [userId, applyState]);

  // Pembungkus: loading, penanganan izin ditolak, dan error.
  const run = async (action: () => Promise<boolean | void>, okMessage: string) => {
    if (busy) return;
    setBusy(true);
    try {
      const result = await action();
      if (result === false) {
        Alert.alert("Izin ditolak", "Aktifkan izin notifikasi di pengaturan perangkat.");
      } else {
        setMessage(okMessage);
      }
      await refresh();
    } catch (error) {
      Alert.alert("Gagal", error instanceof Error ? error.message : "Terjadi kesalahan.");
    } finally {
      setBusy(false);
    }
  };

  const sessionSeconds = testMode ? TEST_SESSION_SECONDS : STUDY_SESSION_SECONDS;

  const card = [
    styles.card,
    globalStyles.shadow,
    {
      backgroundColor: colors.cardBackground,
      borderColor: colors.border,
    },
  ];

  return (
    <View
      style={{
        flex: 1,
        paddingTop: insets.top,
        backgroundColor: colors.background,
      }}
    >
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={[styles.eyebrow, { color: colors.accent }]}>
          PREFERENSI BELAJAR
        </Text>
        <Text style={[globalStyles.sectionTitle, { color: colors.text }]}>
          Pengingat belajar
        </Text>
        <Text style={[globalStyles.subtitleText, { color: colors.text }]}>
          Notifikasi dibuat langsung di perangkat dan tetap berjalan tanpa server.
        </Text>

        <View style={card}>
          <Text style={[styles.cardTitle, { color: colors.text }]}>
            Uji notifikasi
          </Text>
          <Text style={[styles.cardDescription, { color: colors.secondary }]}>
            Coba notifikasi sekarang atau jadwalkan dalam beberapa detik.
          </Text>
          <AppButton disabled={busy} label="Notifikasi instan" onPress={() => run(scheduleInstant, "Notifikasi instan dikirim.")} />
          <AppButton disabled={busy} label="Ingatkan 5 detik lagi" onPress={() => run(() => scheduleAfterSeconds(5), "Dijadwalkan 5 detik lagi. Boleh tutup aplikasi.")} />
        </View>

        <View style={card}>
          <Text style={[styles.cardTitle, { color: colors.text }]}>
            Pengingat harian
          </Text>
          <View style={styles.timeRow}>
            <Stepper label="Jam" value={hour} onChange={setHour} max={23} />
            <Text style={[styles.colon, { color: colors.text }]}>:</Text>
            <Stepper label="Menit" value={minute} onChange={setMinute} max={59} />
          </View>
          <AppButton disabled={busy}
            label={dailyActive ? "Perbarui pengingat" : "Aktifkan pengingat harian"}
            onPress={() => run(() => scheduleDailyReminder(userId, { hour, minute }), `Pengingat harian aktif pukul ${pad(hour)}:${pad(minute)}.`)}
          />
          {dailyActive ? (
            <AppButton disabled={busy} label="Matikan pengingat" danger onPress={() => run(() => disableDailyReminder(userId), "Pengingat harian dimatikan.")} />
          ) : null}
        </View>

        <View style={card}>
          <Text style={[styles.cardTitle, { color: colors.text }]}>
            Sesi belajar
          </Text>
          <View style={styles.switchRow}>
            <Text style={{ color: colors.text, flex: 1 }}>Mode uji ({TEST_SESSION_SECONDS} detik, bukan 30 menit)</Text>
            <Switch value={testMode} onValueChange={setTestMode} />
          </View>
          <AppButton disabled={busy}
            label={sessionActive ? "Mulai ulang sesi" : "Mulai sesi belajar"}
            onPress={() => run(() => startStudySession(userId, sessionSeconds), `Sesi dimulai. Alarm berbunyi dalam ${sessionSeconds} detik.`)}
          />
          {sessionActive ? (
            <AppButton disabled={busy} label="Selesai lebih awal" danger onPress={() => run(async () => { await cancelStudySession(userId); }, "Alarm sesi dibatalkan.")} />
          ) : null}
        </View>

        {message ? (
          <Text style={[styles.message, { color: colors.accent }]}>{message}</Text>
        ) : null}
        <View style={{ height: 90 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  content: { padding: 18, paddingTop: 22, paddingBottom: 110, gap: 14 },
  eyebrow: {
    fontSize: 10,
    fontWeight: "700",
    letterSpacing: 1.4,
    marginBottom: -8,
  },
  card: {
    borderRadius: BORDER_RADIUS * 1.25,
    borderWidth: 1,
    padding: 18,
    gap: 11,
  },
  cardTitle: { fontSize: 16, fontWeight: "700" },
  cardDescription: { fontSize: 13, lineHeight: 19 },
  button: {
    paddingVertical: 13,
    borderRadius: BORDER_RADIUS,
    alignItems: "center",
  },
  buttonText: { color: "#fff", fontWeight: "600" },
  timeRow: { flexDirection: "row", alignItems: "flex-end", justifyContent: "center", gap: 12 },
  colon: { fontSize: 24, fontWeight: "700", paddingBottom: 6 },
  stepper: { alignItems: "center" },
  stepperLabel: { fontSize: 12, marginBottom: 4 },
  stepperRow: { flexDirection: "row", alignItems: "center", gap: 12 },
  stepperValue: { fontSize: 24, fontWeight: "700", minWidth: 36, textAlign: "center" },
  stepBtn: { width: 40, height: 40, borderWidth: 1, borderRadius: 12, alignItems: "center", justifyContent: "center" },
  switchRow: { flexDirection: "row", alignItems: "center", gap: 8 },
  message: { textAlign: "center", marginTop: 4 },
});