// Efek samping: memasang setNotificationHandler sejak modul dimuat.
import "@/lib/notificationService";
import BottomNav from "@/components/BottomNav";
import { AuthProvider, useAuth } from "@/context/AuthContext";
import { LearningProgressProvider } from "@/context/LearningProgressContext";
import { ThemeProvider, useTheme } from "@/context/ThemeContext";
import { routeToMissionScreen } from "@/lib/dispatcher";
import * as Notifications from "expo-notifications";
import { Stack, useRouter, useSegments } from "expo-router";
import { useEffect, useRef } from "react";
import { ActivityIndicator, StyleSheet, View } from "react-native";
import {
  SafeAreaProvider,
  useSafeAreaInsets,
} from "react-native-safe-area-context";

// Komponen ini berada di dalam semua provider, aman memanggil useTheme(),
// useAuth(), useSafeAreaInsets(), useSegments(), dan useRouter().
function RootLayoutContent() {
  const insets = useSafeAreaInsets();
  const { colors, themeLoaded } = useTheme();
  const { user, loading } = useAuth();
  const segments = useSegments();
  const router = useRouter();

  const inAuthGroup = segments[0] === "(auth)";

  // Listener dibuat sekali saat mount. Status guard dibaca lewat ref supaya
  // subscription tidak terdaftar ulang setiap render.
  const routerRef = useRef(router);
  const readyRef = useRef(false);
  const pendingResponse = useRef<unknown>(undefined);
  const processedIds = useRef<Set<string>>(new Set());

  // Overlay dipakai saat sesi dipulihkan dan saat redirect masih tertunda.
  // Nilainya diturunkan langsung dari kondisi guard, tanpa setState di effect.
  const needsRedirect =
    !loading && ((!user && !inAuthGroup) || (user && inAuthGroup));
  const showOverlay = !themeLoaded || loading || needsRedirect;

  useEffect(() => {
    // RULE 1: sesi masih dipulihkan — jangan redirect dulu.
    if (loading) return;

    // RULE 2 & 4: tanpa user di luar grup auth (termasuk setelah logout),
    // kunci kembali ke /login.
    if (!user && !inAuthGroup) {
      router.replace("/login");
      return;
    }

    // RULE 3: sudah login tapi masih di grup auth → masuk ke Home.
    if (user && inAuthGroup) {
      router.replace("/");
    }
  }, [user, loading, inAuthGroup, router]);

  useEffect(() => {
    routerRef.current = router;
    readyRef.current = !loading && Boolean(user) && !inAuthGroup;
  }, [router, loading, user, inAuthGroup]);

  useEffect(() => {
    let active = true;

    // Satu response hanya diproses sekali, baik datang dari cold start
    // maupun dari listener ketukan (identifier yang sama).
    const handleResponse = (response: Notifications.NotificationResponse) => {
      const identifier = response.notification.request.identifier;
      if (processedIds.current.has(identifier)) return;
      processedIds.current.add(identifier);

      const data = response.notification.request.content.data;
      if (!readyRef.current) {
        // Sesi belum pulih / masih di grup auth: tunda sampai guard selesai.
        pendingResponse.current = data;
        return;
      }
      routeToMissionScreen(data, routerRef.current);
    };

    // Cold start: listener belum terpasang saat notifikasi diketuk.
    Notifications.getLastNotificationResponseAsync()
      .then((response) => {
        if (!active || !response) return;
        handleResponse(response);
        // Bersihkan agar response lama tidak diproses ulang saat app dibuka lagi.
        Notifications.clearLastNotificationResponse();
      })
      .catch((error) => {
        console.error("[notifications] failed to read the last response", error);
      });

    // Foreground: notifikasi hanya dicatat, tidak memicu navigasi.
    const received = Notifications.addNotificationReceivedListener((notification) => {
      console.log("[notifications] diterima di foreground", {
        identifier: notification.request.identifier,
        data: notification.request.content.data,
      });
    });

    // Background / cold start saat JS sudah hidup: navigasi hanya saat diketuk.
    const responded = Notifications.addNotificationResponseReceivedListener(handleResponse);

    return () => {
      active = false;
      received.remove();
      responded.remove();
    };
  }, []);

  // Jalankan tujuan tertunda begitu user siap DAN sudah di luar grup (auth).
  useEffect(() => {
    if (loading || !user || inAuthGroup) return;
    if (pendingResponse.current === undefined) return;
    const data = pendingResponse.current;
    pendingResponse.current = undefined;
    routeToMissionScreen(data, router);
  }, [user, loading, inAuthGroup, router]);

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      {/* <Stack> HARUS selalu dirender, jangan diganti spinner. */}
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: colors.background },
        }}
      >
        <Stack.Screen name="(auth)/login" options={{ title: "Masuk" }} />
        <Stack.Screen
          name="(auth)/supabase-health"
          options={{ title: "Status layanan" }}
        />
        <Stack.Screen name="(app)/index" options={{ title: "Beranda" }} />
        <Stack.Screen name="(app)/learn" options={{ title: "Belajar" }} />
        <Stack.Screen
          name="(app)/achievement"
          options={{ title: "Pencapaian" }}
        />
        <Stack.Screen name="(app)/profile" options={{ title: "Profil" }} />
        <Stack.Screen name="(app)/helpdemo" options={{ title: "Bantuan" }} />
        <Stack.Screen name="(app)/document" options={{ title: "Dokumen" }} />
        <Stack.Screen name="(app)/camera" options={{ title: "Kamera" }} />
        <Stack.Screen name="(app)/local" options={{ title: "Pengingat" }} />
        <Stack.Screen name="(app)/course/[id]" options={{ title: "Materi" }} />
      </Stack>

      {user && !loading && !inAuthGroup ? (
        <BottomNav bottomInset={insets.bottom} />
      ) : null}

      {showOverlay ? (
        <View style={[styles.overlay, { backgroundColor: colors.background }]}>
          <ActivityIndicator size="large" color={colors.primary} />
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  overlay: {
    ...StyleSheet.absoluteFill,
    alignItems: "center",
    justifyContent: "center",
    zIndex: 10,
  },
});

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <ThemeProvider>
        <AuthProvider>
          <LearningProgressProvider>
            <RootLayoutContent />
          </LearningProgressProvider>
        </AuthProvider>
      </ThemeProvider>
    </SafeAreaProvider>
  );
}
