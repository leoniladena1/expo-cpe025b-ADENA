import { useState } from "react";
import { View, StyleSheet, StatusBar } from "react-native";

import AppHeader from "./components/AppHeader.js";
import GoalInput from "./components/GoalInput";
import GoalList from "./components/GoalList";

const CREAM = "#faf8f4";

export default function App() {
  const [courseGoals, setCourseGoals] = useState([]);

  function addGoalHandler(text) {
    setCourseGoals((prev) => [...prev, { id: Date.now().toString(), text }]);
  }

  function deleteGoalHandler(id) {
    setCourseGoals((prev) => prev.filter((g) => g.id !== id));
  }

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <AppHeader />
      <GoalInput onAddGoal={addGoalHandler} />
      <GoalList goals={courseGoals} onDelete={deleteGoalHandler} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: CREAM,
    paddingTop: 60,
    paddingHorizontal: 28,
  },
});