import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import * as Haptics from "expo-haptics";
import { BORDER_RADIUS, useTheme } from "@/context/ThemeContext";
import { globalStyles } from "@/styles";
import { useLearningProgress } from "@/context/LearningProgressContext"; // Import context

interface DailyGoalProps {
  isCompleted: boolean;
  onStartLearning: () => void;
}

export default function DailyGoal({
  isCompleted,
  onStartLearning,
}: DailyGoalProps) {
  const { colors } = useTheme();
  const { isDailyGoalActive } = useLearningProgress(); // Get isDailyGoalActive from context

  // Getaran ringan saat tombol mulai belajar ditekan.
  // Tidak di-await agar kegagalan haptics tidak mengganggu alur.
  const handleStartLearning = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch((error) => {
      console.warn("[haptics] feedback unavailable", error);
    });
    onStartLearning();
  };

  return (
    <View>
      <View style={styles.sectionTitleContainer}>
        <Text style={[globalStyles.sectionTitle, { color: colors.primary }]}>
          Target Harian
        </Text>
      </View>
      <View
        style={[
          styles.dailyGoalCard,
          globalStyles.shadow,
          {
            backgroundColor: colors.cardBackground,
            borderRadius: BORDER_RADIUS,
            borderColor: colors.border,
          },
        ]}
      >
        <Text style={[styles.dailyGoalTitle, { color: colors.primary }]}>
          {isCompleted
            ? "Target harian tercapai!"
            : "Mulai sesi belajar pertamamu"}
        </Text>
        <Text style={[styles.dailyGoalSubtitle, { color: colors.text }]}>
          {isCompleted
            ? "Bagus! Kembali lagi besok untuk belajar."
            : "Belajar sedikit hari ini membawa dampak besar."}
        </Text>
        <Pressable
          accessibilityRole="button"
          onPress={handleStartLearning}
          disabled={isCompleted || isDailyGoalActive}
          style={[
            styles.startButton,
            {
              backgroundColor:
                isCompleted || isDailyGoalActive
                  ? colors.surfaceMuted
                  : colors.primaryAction,
              borderRadius: BORDER_RADIUS,
              opacity: (isCompleted || isDailyGoalActive) ? 0.7 : 1,
            },
          ]}
        >
          <Text
            style={[
              styles.startButtonText,
              {
                color:
                  isCompleted || isDailyGoalActive
                    ? colors.secondary
                    : colors.tint,
              },
            ]}
          >
            {isCompleted
              ? "Target tercapai"
              : isDailyGoalActive
                ? "Sesi berjalan"
                : "Mulai belajar"}
          </Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  sectionTitleContainer: {
    marginBottom: 12,
  },
  dailyGoalCard: {
    padding: 20,
    marginBottom: 20,
    borderWidth: 1,
  },
  dailyGoalTitle: {
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 4,
  },
  dailyGoalSubtitle: {
    fontSize: 13,
    lineHeight: 19,
    marginBottom: 12,
  },
  startButton: {
    paddingVertical: 13,
    alignItems: "center",
    justifyContent: "center",
  },
  startButtonText: {
    fontSize: 14,
    fontWeight: "700",
  },
});
