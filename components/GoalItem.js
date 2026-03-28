import { View, Text, Pressable, StyleSheet } from "react-native";

const INK = "#1a1714";
const SAND = "#e8e2d9";
const ACCENT = "#c0392b";
const MUTED = "#8a7f74";

function GoalItem(props) {
  return (
    <View style={styles.goalRow}>
      <View style={styles.goalIndex}>
        <Text style={styles.goalIndexText}>
          {String(props.index + 1).padStart(2, "0")}
        </Text>
      </View>

      <View style={styles.goalDivider} />

      <Text style={styles.goalText} numberOfLines={2}>
        {props.text}
      </Text>

      <Pressable
        onPress={props.onDelete}
        style={({ pressed }) => [styles.deleteBtn, pressed && styles.deleteBtnPressed]}
        hitSlop={10}
      >
        <Text style={styles.deleteIcon}>×</Text>
      </Pressable>
    </View>
  );
}

export default GoalItem;

const styles = StyleSheet.create({
  goalRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 16,
    paddingHorizontal: 14,
    borderBottomWidth: 1,
    borderBottomColor: SAND,
    gap: 14,
  },
  goalIndex: {
    width: 32,
  },
  goalIndexText: {
    fontFamily: "Courier",
    fontSize: 12,
    color: ACCENT,
    letterSpacing: 1,
    fontWeight: "700",
  },
  goalDivider: {
    width: 1,
    height: 22,
    backgroundColor: SAND,
  },
  goalText: {
    flex: 1,
    fontSize: 16,
    color: INK,
    fontFamily: "Georgia",
    lineHeight: 22,
  },
  deleteBtn: {
    width: 28,
    height: 28,
    alignItems: "center",
    justifyContent: "center",
  },
  deleteBtnPressed: {
    opacity: 0.4,
  },
  deleteIcon: {
    fontSize: 22,
    color: MUTED,
    lineHeight: 26,
    fontWeight: "300",
  },
});