import { LearningMaterial } from "@/api/learningMaterials";
import { useLearningProgress } from "@/context/LearningProgressContext"; // Import context
import { BORDER_RADIUS, useTheme } from "@/context/ThemeContext";
import { globalStyles } from "@/styles";
import { MaterialIcons } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import {
  Alert,
  Linking,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";

interface LearningMaterialsListProps {
  materials: LearningMaterial[];
  loading: boolean;
  error: string | null;
  notice?: string | null;
  onRetry: () => void;
}

export default function LearningMaterialsList({
  materials,
  loading,
  error,
  notice,
  onRetry,
}: LearningMaterialsListProps) {
  const { colors } = useTheme();
  const { completeLearningSession } = useLearningProgress(); // Get completion function

  if (loading && materials.length === 0) {
    return (
      <View style={styles.messageContainer}>
        <Text style={[styles.message, { color: colors.secondary }]}>
          Memuat materi...
        </Text>
      </View>
    );
  }

  if (error && materials.length === 0) {
    return (
      <View style={styles.messageContainer}>
        <Text style={[styles.message, { color: colors.text }]}>{error}</Text>
        <Pressable
          accessibilityRole="button"
          onPress={onRetry}
          style={[styles.retryButton, { backgroundColor: colors.primaryAction }]}
        >
          <Text style={styles.retryText}>Coba lagi</Text>
        </Pressable>
      </View>
    );
  }

  if (materials.length === 0) {
    return (
      <View style={styles.messageContainer}>
        <Text style={[styles.message, { color: colors.secondary }]}>
          Belum ada materi untuk kategori ini.
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.list}>
      {notice ? (
        <View
          style={[
            styles.noticeBox,
            { backgroundColor: colors.cardBackground, borderColor: colors.border },
          ]}
        >
          <Text style={[styles.noticeText, { color: colors.secondary }]}>
            {notice}
          </Text>
          {!loading ? (
            <Pressable accessibilityRole="button" onPress={onRetry}>
              <Text style={[styles.noticeAction, { color: colors.primary }]}>
                Coba muat ulang
              </Text>
            </Pressable>
          ) : null}
        </View>
      ) : null}
      {materials.map((material) => {
        const openMaterial = async () => {
          // Getaran ringan sebagai umpan balik. Tidak di-await dan error-nya
          // diabaikan agar materi tetap terbuka walau haptics tidak tersedia.
          Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium).catch(
            (error) => console.warn("[haptics] feedback unavailable", error),
          );

          try {
            const url = new URL(material.url);
            if (url.protocol !== "https:") {
              throw new Error("Tautan materi harus menggunakan HTTPS.");
            }
            await Linking.openURL(url.toString());

            // Mark session as completed when material is opened
            await completeLearningSession();
          } catch (openError) {
            Alert.alert(
              "Gagal membuka materi",
              openError instanceof Error
                ? openError.message
                : "Tautan materi tidak dapat dibuka.",
            );
          }
        };

        return (
          <Pressable
            key={material.id}
            accessibilityRole="link"
            accessibilityLabel={`Buka materi ${material.judul}`}
            onPress={openMaterial}
            style={({ pressed }) => [
              styles.materialCard,
              globalStyles.shadow,
              {
                backgroundColor: colors.cardBackground,
                borderColor: colors.border,
                borderRadius: BORDER_RADIUS,
                opacity: pressed ? 0.75 : 1,
              },
            ]}
          >
            <MaterialIcons name="menu-book" size={22} color={colors.primary} />
            <View style={styles.materialText}>
              <Text style={[styles.materialTitle, { color: colors.primary }]}>
                {material.judul}
              </Text>
              <Text style={[styles.materialUrl, { color: colors.secondary }]}>
                {material.url}
              </Text>
            </View>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  list: {
    gap: 12,
    marginTop: 16,
  },
  materialCard: {
    alignItems: "center",
    borderWidth: 1,
    flexDirection: "row",
    gap: 12,
    padding: 14,
  },
  materialText: {
    flex: 1,
  },
  materialTitle: {
    fontSize: 15,
    fontWeight: "600",
    lineHeight: 21,
  },
  materialUrl: {
    fontSize: 12,
    marginTop: 4,
    lineHeight: 17,
  },
  messageContainer: {
    alignItems: "center",
    marginTop: 24,
    padding: 16,
  },
  message: {
    fontSize: 14,
    textAlign: "center",
    lineHeight: 20,
  },
  noticeBox: {
    borderWidth: 1,
    borderRadius: BORDER_RADIUS / 2,
    padding: 10,
    gap: 6,
  },
  noticeText: {
    fontSize: 12,
    lineHeight: 17,
  },
  noticeAction: {
    fontSize: 12,
    fontWeight: "600",
  },
  retryButton: {
    borderRadius: BORDER_RADIUS / 2,
    marginTop: 12,
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  retryText: {
    color: "#ffffff",
    fontWeight: "600",
  },
});
