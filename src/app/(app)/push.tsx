// src/app/(app)/push.tsx
import { useAuth } from "@/context/AuthContext";
import { BORDER_RADIUS, useTheme } from "@/context/ThemeContext";
import { loadPushTokenCache, savePushTokenCache } from "@/lib/local/pushTokenCache";
import {
  registerForPushNotificationsAsync,
  type PushRegistrationResult,
} from "@/lib/notificationService";
import { globalStyles } from "@/styles";
import * as Clipboard from "expo-clipboard";
import { useEffect, useState } from "react";
import {
  Linking,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

type Status = "idle" | "success" | "error";
type FailureReason = Exclude<PushRegistrationResult, { ok: true }>["reason"];

const TEST_URL = "https://expo.dev/notifications";

function failureMessage(reason: FailureReason, detail: string): string {
  switch (reason) {
    case "not-device":
      return "Push notification hanya bisa diuji di perangkat fisik. Emulator tidak menghasilkan token yang valid.";
    case "permission-denied":
      return "Izin notifikasi ditolak. Aktifkan izin untuk aplikasi ini di pengaturan perangkat, lalu coba lagi.";
    case "no-project-id":
      return "projectId Expo belum tersedia. Jalankan `eas init` dan pastikan extra.eas.projectId terisi di app.json.";
    case "error":
      return `Gagal mengambil token: ${detail}`;
  }
}

function AppButton({
  label,
  onPress,
  disabled,
  variant = "primary",
}: {
  label: string;
  onPress: () => void;
  disabled?: boolean;
  variant?: "primary" | "secondary";
}) {
  const { colors } = useTheme();
  const secondary = variant === "secondary";
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled }}
      disabled={disabled}
      onPress={onPress}
      style={[
        styles.button,
        {
          backgroundColor: secondary ? colors.cardBackground : colors.primary,
          borderColor: colors.border,
          opacity: disabled ? 0.6 : 1,
        },
      ]}
    >
      <Text
        style={[
          styles.buttonText,
          { color: secondary ? colors.text : colors.tint },
        ]}
      >
        {label}
      </Text>
    </Pressable>
  );
}

export default function PushScreen() {
  const insets = useSafeAreaInsets();
  const { colors } = useTheme();
  const { user } = useAuth();
  const userId = user?.id ?? "";

  const [token, setToken] = useState<string | null>(null);
  const [cachedAt, setCachedAt] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!userId) return;
    let active = true;
    loadPushTokenCache(userId)
      .then((cached) => {
        if (!active || !cached) return;
        setToken(cached.token);
        setCachedAt(cached.cachedAt);
        setMessage("Menampilkan token push tersimpan. Daftarkan ulang untuk memperbarui.");
      })
      .catch(() => {
        // Cache token tidak wajib; abaikan jika gagal dibaca.
      });
    return () => {
      active = false;
    };
  }, [userId]);

  const register = async () => {
    if (loading) return;
    setLoading(true);
    setStatus("idle");
    setMessage(null);
    setCopied(false);
    try {
      const result = await registerForPushNotificationsAsync();
      if (result.ok) {
        setToken(result.token);
        const now = new Date().toISOString();
        setCachedAt(now);
        setStatus("success");
        setMessage("Perangkat berhasil didaftarkan. Token siap dipakai untuk uji push.");
        if (userId) {
          void savePushTokenCache(userId, result.token).catch(() => {
            // Token tetap ditampilkan walau penyimpanan cache gagal.
          });
        }
        return;
      }

      const cached = userId ? await loadPushTokenCache(userId) : null;
      if (cached) {
        setToken(cached.token);
        setCachedAt(cached.cachedAt);
        setStatus("error");
        setMessage(
          `${failureMessage(result.reason, result.message)} Menampilkan token tersimpan terakhir.`,
        );
      } else {
        setToken(null);
        setCachedAt(null);
        setStatus("error");
        setMessage(failureMessage(result.reason, result.message));
      }
    } catch (error) {
      const cached = userId ? await loadPushTokenCache(userId) : null;
      if (cached) {
        setToken(cached.token);
        setCachedAt(cached.cachedAt);
        setStatus("error");
        setMessage(
          `${error instanceof Error ? error.message : "Gagal mendaftarkan perangkat."} Menampilkan token tersimpan terakhir.`,
        );
      } else {
        setToken(null);
        setCachedAt(null);
        setStatus("error");
        setMessage(error instanceof Error ? error.message : "Gagal mendaftarkan perangkat.");
      }
    } finally {
      setLoading(false);
    }
  };

  const copyToken = async () => {
    if (!token) return;
    try {
      await Clipboard.setStringAsync(token);
      setCopied(true);
    } catch {
      setStatus("error");
      setMessage("Gagal menyalin token ke clipboard.");
    }
  };

  const openTestPage = async () => {
    try {
      await Linking.openURL(TEST_URL);
    } catch {
      setMessage(`Gagal membuka browser. Buka manual di ${TEST_URL}`);
    }
  };

  const card = [styles.card, globalStyles.shadow, { backgroundColor: colors.cardBackground }];

  return (
    <View
      style={[
        styles.safeArea,
        { paddingTop: insets.top, backgroundColor: colors.background },
      ]}
    >
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={[globalStyles.sectionTitle, { color: colors.primary }]}>
          Push Notification
        </Text>
        <Text style={[globalStyles.subtitleText, { color: colors.text }]}>
          Daftarkan perangkat lalu uji pengiriman dan routing notifikasi.
        </Text>

        <View style={card}>
          <Text style={[styles.cardTitle, { color: colors.text }]}>
            Token perangkat
          </Text>
          <AppButton
            disabled={loading}
            label={loading ? "Mendaftarkan..." : "Daftarkan perangkat"}
            onPress={register}
          />
          {token ? (
            <>
              <Text style={[styles.label, { color: colors.secondary }]}>
                Token (bisa dipilih):
              </Text>
              <Text
                selectable
                style={[
                  styles.codeBox,
                  {
                    color: colors.text,
                    backgroundColor: colors.background,
                    borderColor: colors.border,
                  },
                ]}
              >
                {token}
              </Text>
              {cachedAt ? (
                <Text style={[styles.meta, { color: colors.secondary }]}>
                  Disimpan: {new Date(cachedAt).toLocaleString("id-ID")}
                </Text>
              ) : null}
              <AppButton
                label={copied ? "Tersalin ✓" : "Salin Token"}
                onPress={copyToken}
                variant="secondary"
              />
            </>
          ) : null}
          {message ? (
            <Text
              style={[
                styles.message,
                { color: status === "error" ? colors.notification : colors.primary },
              ]}
            >
              {message}
            </Text>
          ) : null}
        </View>

        <View style={card}>
          <Text style={[styles.cardTitle, { color: colors.text }]}>Cara uji</Text>
          <Text style={[styles.step, { color: colors.text }]}>
            1. Buka expo.dev/notifications di browser dan tempel token di atas.
          </Text>
          <AppButton
            label="Buka expo.dev/notifications"
            onPress={openTestPage}
            variant="secondary"
          />
          <Text style={[styles.step, { color: colors.text }]}>
            2. Isi Data JSON dengan salah satu contoh ini, lalu kirim.
          </Text>
          <Text
            selectable
            style={[
              styles.codeBox,
              {
                color: colors.text,
                backgroundColor: colors.background,
                borderColor: colors.border,
              },
            ]}
          >
            {'{"screen":"/learn"}'}
          </Text>
          <Text
            selectable
            style={[
              styles.codeBox,
              {
                color: colors.text,
                backgroundColor: colors.background,
                borderColor: colors.border,
              },
            ]}
          >
            {'{"screen":"/course/1"}'}
          </Text>
          <Text style={[styles.step, { color: colors.text }]}>
            3. Foreground: banner muncul tanpa pindah halaman. Background / app
            dimatikan: ketuk banner untuk membuka route sesuai Data JSON.
          </Text>
        </View>

        <View style={{ height: 90 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1 },
  content: { padding: 16, gap: 12 },
  card: { borderRadius: BORDER_RADIUS, padding: 16, gap: 10 },
  cardTitle: { fontSize: 16, fontWeight: "600" },
  button: {
    paddingVertical: 12,
    borderRadius: BORDER_RADIUS,
    alignItems: "center",
    borderWidth: 1,
  },
  buttonText: { fontWeight: "600" },
  label: { fontSize: 12 },
  meta: { fontSize: 11 },
  codeBox: {
    borderWidth: 1,
    borderRadius: 8,
    padding: 10,
    fontSize: 12,
    lineHeight: 18,
  },
  step: { fontSize: 13, lineHeight: 19 },
  message: { textAlign: "center", fontSize: 13 },
});
