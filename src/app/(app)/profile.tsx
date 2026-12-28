import { useAuth } from "@/context/AuthContext";
import { BORDER_RADIUS, useTheme } from "@/context/ThemeContext";
import { logoutUser } from "@/lib/auth";
import { globalStyles } from "@/styles";
import { MaterialIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  Switch,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

interface ProfileActionRowProps {
  title: string;
  description: string;
  icon: keyof typeof MaterialIcons.glyphMap;
  onPress: () => void;
}

function ProfileActionRow({
  title,
  description,
  icon,
  onPress,
}: ProfileActionRowProps) {
  const { colors } = useTheme();

  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [
        styles.settingRow,
        {
          backgroundColor: colors.cardBackground,
          borderColor: colors.border,
          borderRadius: BORDER_RADIUS,
          opacity: pressed ? 0.75 : 1,
        },
      ]}
    >
      <View style={[styles.settingIcon, { backgroundColor: colors.surfaceMuted }]}>
        <MaterialIcons name={icon} size={21} color={colors.accent} />
      </View>
      <View style={styles.settingTextContainer}>
        <Text style={[styles.settingTitle, { color: colors.text }]}>{title}</Text>
        <Text style={[styles.settingDescription, { color: colors.secondary }]}>
          {description}
        </Text>
      </View>
      <MaterialIcons name="chevron-right" size={22} color={colors.secondary} />
    </Pressable>
  );
}

export default function ProfileScreen() {
  const insets = useSafeAreaInsets();
  const { colors, darkMode, toggleTheme } = useTheme();
  const { user } = useAuth();
  const router = useRouter();
  const [signingOut, setSigningOut] = useState(false);

  const metadata = user?.user_metadata;
  const callsign =
    typeof metadata?.callsign === "string" ? metadata.callsign : "Pelajar";
  const email = user?.email ?? "-";

  const handleSignOut = async () => {
    if (signingOut) return;
    setSigningOut(true);
    try {
      const result = await logoutUser();
      if (!result.ok) {
        Alert.alert(
          "Gagal keluar",
          result.message ?? "Tidak dapat keluar. Silakan coba lagi.",
        );
      }
    } catch (error) {
      Alert.alert(
        "Gagal keluar",
        error instanceof Error
          ? error.message
          : "Tidak dapat keluar. Silakan coba lagi.",
      );
    } finally {
      setSigningOut(false);
    }
  };

  return (
    <View
      style={[
        styles.safeArea,
        { paddingTop: insets.top, backgroundColor: colors.background },
      ]}
    >
      <StatusBar barStyle={darkMode ? "light-content" : "dark-content"} />
      <ScrollView contentContainerStyle={styles.scrollViewContent}>
        <Text style={[styles.eyebrow, { color: colors.accent }]}>AKUN SAYA</Text>
        <Text style={[globalStyles.sectionTitle, { color: colors.text }]}>
          Profil
        </Text>
        <Text style={[globalStyles.subtitleText, { color: colors.secondary }]}>
          Kelola akun dan preferensi belajarmu.
        </Text>

        <View
          style={[
            styles.accountCard,
            globalStyles.shadow,
            {
              backgroundColor: colors.cardBackground,
              borderColor: colors.border,
              borderRadius: BORDER_RADIUS * 1.5,
            },
          ]}
        >
          <View style={[styles.avatar, { backgroundColor: colors.surfaceMuted }]}>
            <MaterialIcons name="person" size={30} color={colors.accent} />
          </View>
          <View style={styles.accountText}>
            <Text style={[styles.cardTitle, { color: colors.text }]}>
              {callsign}
            </Text>
            <Text style={[styles.accountEmail, { color: colors.secondary }]}>
              {email}
            </Text>
            <View style={[styles.roleBadge, { backgroundColor: colors.surfaceMuted }]}>
              <Text style={[styles.roleText, { color: colors.accent }]}>
                Akun pelajar
              </Text>
            </View>
          </View>
          <Pressable
            accessibilityRole="button"
            accessibilityState={{ disabled: signingOut }}
            onPress={handleSignOut}
            disabled={signingOut}
            style={[
              styles.signOutButton,
              {
                backgroundColor: colors.surfaceMuted,
                opacity: signingOut ? 0.6 : 1,
              },
            ]}
          >
            {signingOut ? (
              <ActivityIndicator color={colors.notification} size="small" />
            ) : (
              <MaterialIcons name="logout" size={20} color={colors.notification} />
            )}
          </Pressable>
        </View>

        <Text style={[styles.sectionHeading, { color: colors.text }]}>
          Preferensi
        </Text>
        <View
          style={[
            styles.settingRow,
            {
              backgroundColor: colors.cardBackground,
              borderColor: colors.border,
              borderRadius: BORDER_RADIUS,
            },
          ]}
        >
          <View style={[styles.settingIcon, { backgroundColor: colors.surfaceMuted }]}>
            <MaterialIcons
              name={darkMode ? "dark-mode" : "light-mode"}
              size={21}
              color={colors.accent}
            />
          </View>
          <View style={styles.settingTextContainer}>
            <Text style={[styles.settingTitle, { color: colors.text }]}>
              Tema tampilan
            </Text>
            <Text style={[styles.settingDescription, { color: colors.secondary }]}>
              {darkMode ? "Mode gelap aktif" : "Mode terang aktif"}
            </Text>
          </View>
          <Switch
            accessibilityLabel="Aktifkan tema gelap"
            value={darkMode}
            onValueChange={toggleTheme}
            trackColor={{ false: colors.border, true: colors.accent }}
            thumbColor={colors.tint}
          />
        </View>

        <Text style={[styles.sectionHeading, { color: colors.text }]}>
          Fitur belajar
        </Text>
        <ProfileActionRow
          icon="notifications-none"
          title="Pengingat belajar"
          description="Atur notifikasi lokal dan target sesi"
          onPress={() => router.push("/local")}
        />
        <ProfileActionRow
          icon="attach-file"
          title="Materi tambahan"
          description="Pilih dokumen dari perangkat"
          onPress={() => router.push("/document")}
        />
        <ProfileActionRow
          icon="photo-camera"
          title="Foto materi"
          description="Ambil dan simpan foto catatan"
          onPress={() => router.push("/camera")}
        />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  scrollViewContent: {
    paddingTop: 22,
    paddingHorizontal: 18,
    paddingBottom: 110,
  },
  eyebrow: {
    fontSize: 10,
    fontWeight: "700",
    letterSpacing: 1.4,
    marginBottom: 5,
  },
  accountCard: {
    alignItems: "center",
    borderWidth: 1,
    flexDirection: "row",
    marginTop: 22,
    padding: 16,
  },
  avatar: {
    alignItems: "center",
    borderRadius: 16,
    height: 54,
    justifyContent: "center",
    width: 54,
  },
  accountText: {
    flex: 1,
    marginHorizontal: 12,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: "700",
  },
  accountEmail: {
    fontSize: 12,
    marginTop: 3,
  },
  roleBadge: {
    alignSelf: "flex-start",
    borderRadius: 20,
    marginTop: 8,
    paddingHorizontal: 9,
    paddingVertical: 4,
  },
  roleText: {
    fontSize: 10,
    fontWeight: "700",
  },
  signOutButton: {
    alignItems: "center",
    borderRadius: 12,
    height: 40,
    justifyContent: "center",
    width: 40,
  },
  sectionHeading: {
    fontSize: 16,
    fontWeight: "700",
    marginBottom: 10,
    marginTop: 26,
  },
  settingRow: {
    alignItems: "center",
    borderWidth: 1,
    flexDirection: "row",
    marginBottom: 10,
    minHeight: 72,
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  settingIcon: {
    alignItems: "center",
    borderRadius: 12,
    height: 40,
    justifyContent: "center",
    marginRight: 12,
    width: 40,
  },
  settingTextContainer: {
    flex: 1,
  },
  settingTitle: {
    fontSize: 14,
    fontWeight: "700",
  },
  settingDescription: {
    fontSize: 12,
    lineHeight: 17,
    marginTop: 3,
  },
});
