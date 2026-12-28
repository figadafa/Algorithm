
import React, {
  createContext,
  useState,
  useContext,
  useEffect,
  ReactNode,
} from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface Colors {
  primary: string;
  primaryAction: string;
  accent: string;
  secondary: string;
  background: string;
  surfaceMuted: string;
  text: string;
  tint: string;
  cardBackground: string;
  border: string;
  notification: string;
  notificationAction: string;
  // Tambahkan warna lain jika diperlukan
}

const lightColors: Colors = {
  primary: '#17324D',
  primaryAction: '#17324D',
  accent: '#168A83',
  secondary: '#66788A',
  background: '#F3F6F9',
  surfaceMuted: '#EAF1F5',
  text: '#1D2D3D',
  tint: '#FFFFFF',
  cardBackground: '#FFFFFF',
  border: '#DCE5EC',
  notification: '#C64F5D',
  notificationAction: '#C64F5D',
};

const darkColors: Colors = {
  primary: '#83B4DE',
  primaryAction: '#285676',
  accent: '#55C1B4',
  secondary: '#9AAEC0',
  background: '#101B2A',
  surfaceMuted: '#1A2A3D',
  text: '#E8EFF5',
  tint: '#FFFFFF',
  cardBackground: '#17283B',
  border: '#2B4055',
  notification: '#F07882',
  notificationAction: '#913B49',
};

interface ThemeContextType {
  darkMode: boolean;
  toggleTheme: () => void;
  colors: Colors;
  themeLoaded: boolean;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

interface ThemeProviderProps {
  children: ReactNode;
}

export const ThemeProvider: React.FC<ThemeProviderProps> = ({ children }) => {
  const [darkMode, setDarkMode] = useState<boolean>(false);
  const [themeLoaded, setThemeLoaded] = useState(false);

  useEffect(() => {
    let active = true;
    AsyncStorage.getItem('@algorithm:theme')
      .then((storedTheme) => {
        if (active) setDarkMode(storedTheme === 'dark');
      })
      .catch((error) => {
        console.error('Failed to restore theme preference', error);
      })
      .finally(() => {
        if (active) setThemeLoaded(true);
      });

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!themeLoaded) return;
    AsyncStorage.setItem('@algorithm:theme', darkMode ? 'dark' : 'light').catch(
      (error) => console.error('Failed to save theme preference', error),
    );
  }, [darkMode, themeLoaded]);

  const toggleTheme = () => setDarkMode((previous) => !previous);
  const colors = darkMode ? darkColors : lightColors;

  return (
    <ThemeContext.Provider value={{ darkMode, toggleTheme, colors, themeLoaded }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

export const BORDER_RADIUS = 12;

