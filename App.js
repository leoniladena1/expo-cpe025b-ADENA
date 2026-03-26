import { useState } from "react";
import { View, Text, TextInput, Pressable, FlatList, StyleSheet } from "react-native";

export default function App() {
  const [enteredGoalText, setEnteredGoalText] = useState("");
  const [courseGoals, setCourseGoals] = useState([]);

  function addGoalHandler() {
    const trimmed = enteredGoalText.trim();
    if (!trimmed) return;

    setCourseGoals((prev) => [
      ...prev,
      { id: Date.now().toString(), text: trimmed },
    ]);

    setEnteredGoalText("");
  }

  function deleteGoalHandler(id) {
    setCourseGoals((prev) => prev.filter((g) => g.id !== id));
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>What do you want to achieve?</Text>

      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholder="Add a goal..."
          value={enteredGoalText}
          onChangeText={setEnteredGoalText}
        />

        <Pressable style={styles.button} onPress={addGoalHandler}>
          <Text style={styles.buttonText}>Add</Text>
        </Pressable>
      </View>

      <FlatList
        data={courseGoals}
        keyExtractor={(item) => item.id}
        renderItem={({ item, index }) => (
          <Pressable onPress={() => deleteGoalHandler(item.id)}>
            <Text style={styles.goalItem}>
              {index + 1}. {item.text}
            </Text>
          </Pressable>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 40,
    backgroundColor: "#f7f6f3",
  },
  title: {
    fontSize: 24,
    marginBottom: 20,
  },
  inputContainer: {
    flexDirection: "row",
    marginBottom: 20,
  },
  input: {
    flex: 1,
    borderBottomWidth: 1,
    borderColor: "#ccc",
    padding: 8,
  },
  button: {
    backgroundColor: "#111",
    padding: 10,
    marginLeft: 10,
  },
  buttonText: {
    color: "#fff",
  },
  goalItem: {
    padding: 10,
    borderBottomWidth: 1,
    borderColor: "#ddd",
  },
});