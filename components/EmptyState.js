// components/EmptyState.js
import { View, Text, StyleSheet } from "react-native";

const SAND = "#e8e2d9";
const MUTED = "#8a7f74";

export default function EmptyState() {
  return (
    <View style={styles.emptyState}>
      <Text style={styles.emptyMark}>◎</Text>
      <Text style={styles.emptyText}>No goals yet.{"\n"}Add one above.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  emptyState: { alignItems: "center", paddingTop: 60, gap: 14 },
  emptyMark: { fontSize: 32, color: SAND },
  emptyText: {
    fontFamily: "Georgia", fontSize: 16,
    color: MUTED, textAlign: "center", lineHeight: 24,
  },
});