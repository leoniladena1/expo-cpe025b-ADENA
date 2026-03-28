// components/AppHeader.js
import { View, Text, StyleSheet } from "react-native";

const ACCENT = "#c0392b";
const INK = "#1a1714";

export default function AppHeader() {
  return (
    <View style={styles.header}>
      <Text style={styles.eyebrow}>GOAL TRACKER</Text>
      <Text style={styles.headline}>What will{"\n"}you achieve?</Text>
      <View style={styles.headerRule} />
    </View>
  );
}

const styles = StyleSheet.create({
  header: { marginBottom: 32 },
  eyebrow: {
    fontFamily: "Courier", fontSize: 11,
    letterSpacing: 3, color: ACCENT, marginBottom: 10,
  },
  headline: {
    fontSize: 42, fontWeight: "800", color: INK,
    lineHeight: 48, letterSpacing: -1, marginBottom: 20,
  },
  headerRule: { height: 2, backgroundColor: INK, width: 40 },
});