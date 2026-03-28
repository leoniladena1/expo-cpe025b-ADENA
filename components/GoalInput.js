import { useState, useRef } from "react";
import { View, Text, TextInput, Pressable, StyleSheet, Animated } from "react-native";

const INK = "#1a1714";
const SAND = "#e8e2d9";

function GoalInput(props) {
  const [enteredGoalText, setEnteredGoalText] = useState("");
  const [focused, setFocused] = useState(false);

  const btnScale = useRef(new Animated.Value(1)).current;

  function textInputHandler(enteredText) {
    setEnteredGoalText(enteredText);
  }

  function addGoalHandler() {
    const trimmed = enteredGoalText.trim();
    if (!trimmed) return;

    Animated.sequence([
      Animated.timing(btnScale, { toValue: 0.93, duration: 80, useNativeDriver: true }),
      Animated.spring(btnScale, { toValue: 1, tension: 200, friction: 8, useNativeDriver: true }),
    ]).start();

    props.onAddGoal(enteredGoalText);
    setEnteredGoalText("");
  }

  return (
    <View style={[styles.inputWrapper, focused && styles.inputWrapperFocused]}>
      <TextInput
        style={styles.input}
        placeholder="Type a new goal…"
        placeholderTextColor="#b0a898"
        value={enteredGoalText}
        onChangeText={textInputHandler}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        onSubmitEditing={addGoalHandler}
        returnKeyType="done"
      />
      <Animated.View style={{ transform: [{ scale: btnScale }] }}>
        <Pressable
          style={({ pressed }) => [
            styles.addBtn,
            pressed && styles.addBtnPressed,
            !enteredGoalText.trim() && styles.addBtnDisabled,
          ]}
          onPress={addGoalHandler}
          disabled={!enteredGoalText.trim()}
        >
          <Text style={styles.addBtnText}>ADD</Text>
        </Pressable>
      </Animated.View>
    </View>
  );
}

export default GoalInput;

const styles = StyleSheet.create({
  inputWrapper: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    borderWidth: 1.5,
    borderColor: SAND,
    borderRadius: 4,
    paddingHorizontal: 14,
    paddingVertical: 4,
    marginBottom: 24,
    shadowColor: INK,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 6,
  },
  inputWrapperFocused: {
    borderColor: INK,
  },
  input: {
    flex: 1,
    fontSize: 16,
    color: INK,
    paddingVertical: 12,
    fontFamily: "Georgia",
  },
  addBtn: {
    backgroundColor: INK,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 3,
    marginLeft: 10,
  },
  addBtnPressed: {
    backgroundColor: "#333",
  },
  addBtnDisabled: {
    backgroundColor: SAND,
  },
  addBtnText: {
    color: "#fff",
    fontSize: 11,
    fontFamily: "Courier",
    letterSpacing: 2,
    fontWeight: "700",
  },
});