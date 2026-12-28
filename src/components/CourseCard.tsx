import { MaterialIcons } from "@expo/vector-icons";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { BORDER_RADIUS, useTheme } from "@/context/ThemeContext";
import { globalStyles } from "@/styles";

export interface LearningPath {
  id: number;
  title: string;
  description: string;
  icon: keyof typeof MaterialIcons.glyphMap;
}

interface CourseCardProps {
  learningPath: LearningPath;
  onPress?: () => void;
}

export default function CourseCard({ learningPath, onPress }: CourseCardProps) {
  const { colors } = useTheme();
  return (
    <Pressable accessibilityRole="button" onPress={onPress} style={[styles.courseCard, globalStyles.shadow, { backgroundColor: colors.cardBackground, borderRadius: BORDER_RADIUS, borderColor: colors.border }]}>
      <View style={[styles.iconContainer, { backgroundColor: colors.surfaceMuted }]}>
        <MaterialIcons name={learningPath.icon} size={22} color={colors.accent} />
      </View>
      <View style={styles.courseTextContainer}>
        <Text style={[styles.courseTitle, { color: colors.primary }]}>{learningPath.title}</Text>
        <Text style={[styles.courseDescription, { color: colors.text }]}>
          {learningPath.description}
        </Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  courseCard: {
    width: "48.5%",
    minHeight: 104,
    padding: 14,
    marginBottom: 12,
    flexDirection: "column",
    alignItems: "flex-start",
    justifyContent: "space-between",
    borderWidth: 1,
  },
  iconContainer: {
    width: 38,
    height: 38,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 10,
  },
  courseTextContainer: {
    flex: 1,
  },
  courseTitle: {
    fontSize: 15,
    fontWeight: "700",
  },
  courseDescription: {
    fontSize: 12,
    marginTop: 3,
  },
});
