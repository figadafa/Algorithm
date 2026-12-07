import { createClient } from '@supabase/supabase-js';
import { AppState, AppStateStatus } from 'react-native';
import { getSecureItem, setSecureItem, deleteSecureItem } from './secureStorage';

// Pastikan variabel lingkungan sudah terisi
const supabaseUrl = process.env.EXPO_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error(
    'Variabel lingkungan Supabase belum lengkap.\n' +
    'Salin .env.example menjadi .env lalu isi:\n' +
    '- EXPO_PUBLIC_SUPABASE_URL\n' +
    '- EXPO_PUBLIC_SUPABASE_ANON_KEY'
  );
}

// Adapter untuk Expo SecureStore dan localStorage
const ExpoSecureStoreAdapter = {
  getItem: (key: string) => getSecureItem(key),
  setItem: (key: string, value: string) => setSecureItem(key, value),
  removeItem: (key: string) => deleteSecureItem(key),
};

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    storage: ExpoSecureStoreAdapter,
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: false,
  },
});

// Mengelola AppState dan auto-refresh Supabase session secara global
AppState.addEventListener('change', (nextAppState: AppStateStatus) => {
  if (nextAppState === 'active') {
    supabase.auth.startAutoRefresh();
  } else {
    supabase.auth.stopAutoRefresh();
  }
});

// Panggil startAutoRefresh saat modul dimuat jika statusnya aktif
if (AppState.currentState === 'active') {
  supabase.auth.startAutoRefresh();
}
// Catatan: Jika runtime error terkait URL muncul, jalankan `npx expo install react-native-url-polyfill`
// dan import "react-native-url-polyfill/auto"; di baris pertama file ini.

