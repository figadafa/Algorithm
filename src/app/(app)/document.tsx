// =============================================================
// TABLE OF CONTENTS
// 1.1 IMPORTS
// 1.2 EXPORT DEFAULT FUNCTION
//     2.1 STATE
//     2.2 FUNCTION
//     2.3 MAIN RENDER
// 1.3 STYLESHEET
// =============================================================

// 1.1 IMPORTS
import { BORDER_RADIUS, useTheme } from "@/context/ThemeContext";
import { globalStyles } from "@/styles";
import { MaterialIcons } from "@expo/vector-icons";
import * as DocumentPicker from "expo-document-picker";
import { useState } from "react";
import {
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

// 1.2 EXPORT DEFAULT FUNCTION
export default function DocumentScreen() {
  const insets = useSafeAreaInsets();
  const { colors, darkMode } = useTheme();

  // 2.1 STATE
  // Menyimpan file yang dipilih; null artinya belum ada file
  const [document, setDocument] =
    useState<DocumentPicker.DocumentPickerAsset | null>(null);

  // 2.2 FUNCTION
  const pickDocument = async () => {
    // Membuka pemilih file (tidak butuh izin khusus)
    const result = await DocumentPicker.getDocumentAsync({});

    // Jika user menekan Cancel, state tidak berubah
    if (!result.canceled) {
      // assets berupa array, ambil file pertama
      setDocument(result.assets[0]);
    }
  };

  // 2.3 MAIN RENDER
  return (
    <View
      style={[
        styles.safeArea,
        { paddingTop: insets.top, backgroundColor: colors.background },
      ]}
    >
      <StatusBar barStyle={darkMode ? "light-content" : "dark-content"} />
      <ScrollView contentContainerStyle={styles.scrollViewContent}>
        <Text style={[globalStyles.sectionTitle, { color: colors.primary }]}>
          Materi Tambahan
        </Text>
        <Text style={[globalStyles.subtitleText, { color: colors.text }]}>
          Pilih file materi dari dosen
        </Text>

        <Pressable
          accessibilityRole="button"
          onPress={pickDocument}
          style={[styles.pickButton, { backgroundColor: colors.primary }]}
        >
          <MaterialIcons name="attach-file" size={20} color={colors.tint} />
          <Text style={[styles.pickButtonText, { color: colors.tint }]}>
            Pilih Materi
          </Text>
        </Pressable>

        {/* Info file hanya tampil jika sudah ada file yang dipilih */}
        {document && (
          <View
            style={[
              styles.infoCard,
              globalStyles.shadow,
              {
                backgroundColor: colors.cardBackground,
                borderRadius: BORDER_RADIUS,
                borderColor: colors.border,
              },
            ]}
          >
            <Text style={[styles.infoRow, { color: colors.text }]}>
              Nama: {document.name}
            </Text>
            <Text style={[styles.infoRow, { color: colors.text }]}>
              Ukuran: {((document.size ?? 0) / 1024).toFixed(1)} KB
            </Text>
            <Text style={[styles.infoRow, { color: colors.text }]}>
              Tipe: {document.mimeType ?? "-"}
            </Text>
            <Text style={[styles.infoRow, { color: colors.text }]}>
              URI: {document.uri}
            </Text>
          </View>
        )}
      </ScrollView>
    </View>
  );
}

// 1.3 STYLESHEET
const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  scrollViewContent: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    paddingBottom: 90, // ruang untuk BottomNav
  },
  pickButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: BORDER_RADIUS,
    paddingVertical: 12,
    marginTop: 16,
    gap: 8,
  },
  pickButtonText: {
    fontSize: 14,
    fontWeight: "600",
  },
  infoCard: {
    padding: 16,
    marginTop: 16,
    borderWidth: 1,
  },
  infoRow: {
    fontSize: 13,
    marginBottom: 6,
  },
});