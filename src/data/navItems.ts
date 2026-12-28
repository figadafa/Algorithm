import { MaterialIcons } from "@expo/vector-icons";

export interface NavItem {
  id: number;
  label: string;
  icon: keyof typeof MaterialIcons.glyphMap;
}

export const navItems: NavItem[] = [
  { id: 1, label: "Beranda", icon: "home" },
  { id: 2, label: "Belajar", icon: "menu-book" },
  { id: 3, label: "Progres", icon: "emoji-events" },
  { id: 4, label: "Profil", icon: "person" },
  { id: 5, label: "Bantuan", icon: "help-outline" },
];
