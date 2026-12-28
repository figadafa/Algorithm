// =============================================================
// TABLE OF CONTENTS
// 1.1 IMPORTS
// 1.2 EXPORT DEFAULT FUNCTION
//     2.1 STATE
//     2.2 FUNCTION
//     2.3 CONDITIONAL RENDERING
//     2.4 MAIN RENDER
// 1.3 STYLESHEET
// =============================================================

// 1.1 IMPORTS
import { BORDER_RADIUS, useTheme } from "@/context/ThemeContext";
import { globalStyles } from "@/styles";
import { MaterialIcons } from "@expo/vector-icons";
import {
  CameraType,
  CameraView,
  useCameraPermissions,
} from "expo-camera";
import { Asset, requestPermissionsAsync } from "expo-media-library";
import { useEffect, useRef, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  AppState,
  Image,
  Linking,
  Pressable,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

// 1.2 EXPORT DEFAULT FUNCTION
export default function CameraScreen() {
  const insets = useSafeAreaInsets();
  const { colors, darkMode } = useTheme();

  // 2.1 STATE
  // Izin kamera: null artinya masih dimuat
  const [permission, requestPermission, getPermission] =
    useCameraPermissions();
  // Kamera mana yang dipakai: "back" atau "front"
  const [facing, setFacing] = useState<CameraType>("back");
  // Hasil foto disimpan sementara di memori (tidak permanen)
  const [photoUri, setPhotoUri] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  // Ref untuk memanggil takePictureAsync()
  const cameraRef = useRef<CameraView | null>(null);

  // 2.2 FUNCTION
  // Cek ulang izin saat app kembali aktif (misalnya setelah dari pengaturan)
  useEffect(() => {
    const subscription = AppState.addEventListener("change", (state) => {
      if (state === "active") {
        getPermission();
      }
    });

    return () => subscription.remove();
  }, [getPermission]);

  // Tampilkan Alert penolakan dengan jalan ke pengaturan aplikasi
  const showPermissionAlert = () => {
    Alert.alert(
      "Izin kamera ditolak",
      "Kamera tidak bisa dipakai tanpa izin. Aktifkan izin kamera lewat pengaturan aplikasi.",
      [
        { text: "Batal", style: "cancel" },
        { text: "Buka Pengaturan", onPress: () => Linking.openSettings() },
      ],
    );
  };

  // Minta izin kamera; kalau ditolak tampilkan Alert
  const handleRequestPermission = async () => {
    // Di Android dialog izin tidak selalu muncul lagi setelah ditolak.
    // Kalau sistem tidak bisa menanyakan lagi, langsung tawarkan pengaturan.
    if (permission && !permission.canAskAgain) {
      showPermissionAlert();
      return;
    }

    const result = await requestPermission();

    // Selalu sediakan opsi ke pengaturan, baik canAskAgain true maupun false
    if (!result.granted) {
      showPermissionAlert();
    }
  };

  // Ganti kamera depan/belakang (Codelab-3)
  const toggleFacing = () => {
    setFacing((current) => (current === "back" ? "front" : "back"));
  };

  // Ambil foto memakai ref kamera
  const takePhoto = async () => {
    if (!cameraRef.current) return;

    try {
      const photo = await cameraRef.current.takePictureAsync();
      if (photo?.uri) {
        setPhotoUri(photo.uri);
      }
    } catch {
      Alert.alert("Gagal memotret", "Coba lagi beberapa saat.");
    }
  };

  // Simpan foto ke galeri (expo-media-library)
  const saveToGallery = async () => {
    if (!photoUri || saving) return;

    setSaving(true);
    try {
      // true = hanya minta izin menulis (menyimpan), bukan membaca galeri
      const mediaPermission = await requestPermissionsAsync(true);

      if (!mediaPermission.granted) {
        Alert.alert(
          "Izin galeri ditolak",
          "Aktifkan izin galeri untuk menyimpan foto materi.",
        );
        return;
      }

      await Asset.create(photoUri);
      Alert.alert("Berhasil", "Foto materi sudah disimpan ke galeri.");
    } catch {
      Alert.alert("Gagal menyimpan", "Foto tidak bisa disimpan ke galeri.");
    } finally {
      setSaving(false);
    }
  };

  // 2.3 CONDITIONAL RENDERING
  // a) Izin masih dimuat
  if (!permission) {
    return (
      <View
        style={[
          styles.safeArea,
          { paddingTop: insets.top, backgroundColor: colors.background },
        ]}
      >
        <StatusBar barStyle={darkMode ? "light-content" : "dark-content"} />
        <View style={styles.centerContent}>
          <ActivityIndicator size="large" color={colors.primary} />
          <Text style={[styles.centerText, { color: colors.text }]}>
            Memuat izin kamera...
          </Text>
        </View>
      </View>
    );
  }

  // b) Izin belum diberikan -> tampilkan tombol minta izin
  if (!permission.granted) {
    return (
      <View
        style={[
          styles.safeArea,
          { paddingTop: insets.top, backgroundColor: colors.background },
        ]}
      >
        <StatusBar barStyle={darkMode ? "light-content" : "dark-content"} />
        <View style={styles.centerContent}>
          <MaterialIcons name="no-photography" size={56} color={colors.secondary} />
          <Text style={[styles.centerTitle, { color: colors.primary }]}>
            Izin kamera diperlukan
          </Text>
          <Text style={[styles.centerText, { color: colors.text }]}>
            Algorithm memakai kamera untuk memotret materi dari dosen.
          </Text>
          <Pressable
            accessibilityRole="button"
            onPress={handleRequestPermission}
            style={[styles.permissionButton, { backgroundColor: colors.primaryAction }]}
          >
            <Text style={[styles.permissionButtonText, { color: colors.tint }]}>
              Izinkan Kamera
            </Text>
          </Pressable>
        </View>
      </View>
    );
  }

  // 2.4 MAIN RENDER
  return (
    <View
      style={[
        styles.safeArea,
        { paddingTop: insets.top, backgroundColor: colors.background },
      ]}
    >
      <StatusBar barStyle={darkMode ? "light-content" : "dark-content"} />
      <View style={styles.content}>
        <Text style={[globalStyles.sectionTitle, { color: colors.primary }]}>
          Foto Materi
        </Text>
        <Text style={[globalStyles.subtitleText, { color: colors.text }]}>
          Potret materi dari dosen
        </Text>

        <View
          style={[
            styles.cameraContainer,
            globalStyles.shadow,
            {
              backgroundColor: colors.cardBackground,
              borderColor: colors.border,
              borderRadius: BORDER_RADIUS,
            },
          ]}
        >
          {photoUri ? (
            // Pratinjau hasil foto
            <Image source={{ uri: photoUri }} style={styles.camera} />
          ) : (
            <CameraView ref={cameraRef} style={styles.camera} facing={facing} />
          )}
        </View>

        {photoUri ? (
          // Tombol setelah foto diambil
          <View style={styles.controls}>
            <Pressable
              accessibilityRole="button"
              onPress={() => setPhotoUri(null)}
              style={[
                styles.actionButton,
                { backgroundColor: colors.surfaceMuted },
              ]}
            >
              <Text style={[styles.actionButtonText, { color: colors.text }]}>
                Ambil Ulang
              </Text>
            </Pressable>
            <Pressable
              accessibilityRole="button"
              accessibilityState={{ disabled: saving }}
              onPress={saveToGallery}
              disabled={saving}
              style={[
                styles.actionButton,
                {
                  backgroundColor: colors.primaryAction,
                  opacity: saving ? 0.7 : 1,
                },
              ]}
            >
              <Text style={[styles.actionButtonText, { color: colors.tint }]}>
                {saving ? "Menyimpan..." : "Simpan ke Galeri"}
              </Text>
            </Pressable>
          </View>
        ) : (
          // Tombol ganti kamera dan ambil foto
          <View style={styles.controls}>
            <Pressable
              accessibilityRole="button"
              onPress={toggleFacing}
              style={[
                styles.flipButton,
                { borderColor: colors.border, backgroundColor: colors.cardBackground },
              ]}
            >
              <MaterialIcons
                name="flip-camera-android"
                size={24}
                color={colors.primary}
              />
            </Pressable>
            <Pressable
              accessibilityRole="button"
              onPress={takePhoto}
              style={[styles.shutterButton, { backgroundColor: colors.primaryAction }]}
            >
              <MaterialIcons name="photo-camera" size={32} color={colors.tint} />
            </Pressable>
          </View>
        )}
      </View>
    </View>
  );
}

// 1.3 STYLESHEET
const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  content: {
    flex: 1,
    paddingTop: 18,
    paddingHorizontal: 16,
    paddingBottom: 90, // ruang untuk BottomNav
  },
  centerContent: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 24,
    paddingBottom: 90, // ruang untuk BottomNav
    gap: 12,
  },
  centerTitle: {
    fontSize: 20,
    fontWeight: "700",
    textAlign: "center",
  },
  centerText: {
    fontSize: 14,
    textAlign: "center",
  },
  permissionButton: {
    borderRadius: BORDER_RADIUS + 2,
    paddingVertical: 14,
    paddingHorizontal: 24,
    marginTop: 8,
  },
  permissionButtonText: {
    fontSize: 14,
    fontWeight: "600",
  },
  cameraContainer: {
    flex: 1,
    marginTop: 12,
    borderWidth: 1,
    overflow: "hidden",
  },
  camera: {
    flex: 1,
  },
  controls: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 16,
    marginTop: 16,
  },
  flipButton: {
    width: 52,
    height: 52,
    borderRadius: 26,
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  shutterButton: {
    width: 72,
    height: 72,
    borderRadius: 36,
    alignItems: "center",
    justifyContent: "center",
  },
  actionButton: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: BORDER_RADIUS,
    paddingVertical: 12,
  },
  actionButtonText: {
    fontSize: 14,
    fontWeight: "600",
  },
});
