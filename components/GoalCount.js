// components/GoalCount.js
import { View, Text, StyleSheet } from "react-native";

const MUTED = "#8a7f74";
const SAND = "#e8e2d9";

export default function GoalCount({ count }) {
  if (count === 0) return null;
  return (
    <View style={styles.countRow}>
      <Text style={styles.countLabel}>
        {count} {count === 1 ? "goal" : "goals"} set
      </Text>
      <View style={styles.countLine} />
    </View>
  );
}

const styles = StyleSheet.create({
  countRow: { flexDirection: "row", alignItems: "center", marginBottom: 8, gap: 12 },
  countLabel: {
    fontFamily: "Courier", fontSize: 11,
    letterSpacing: 2, color: MUTED, textTransform: "uppercase",
  },
  countLine: { flex: 1, height: 1, backgroundColor: SAND },
});