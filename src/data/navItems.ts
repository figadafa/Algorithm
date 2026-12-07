import { MaterialIcons } from "@expo/vector-icons";

export interface NavItem {
  id: number;
  label: string;
  icon: keyof typeof MaterialIcons.glyphMap;
}

export const navItems: NavItem[] = [
  { id: 1, label: "Home", icon: "home" },
  { id: 2, label: "Learn", icon: "book" },
  { id: 3, label: "Achievement", icon: "emoji-events" },
  { id: 4, label: "Profile", icon: "person" },
  { id: 5, label: "Help", icon: "help" },
];
