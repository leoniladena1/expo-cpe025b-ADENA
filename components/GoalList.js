// components/GoalList.js
import { ScrollView, FlatList, StyleSheet } from "react-native";
import GoalItem from "./GoalItem";
import GoalCount from "./GoalCount";
import EmptyState from "./EmptyState";

const SAND = "#e8e2d9";
const USE_FLATLIST = false;

export default function GoalList({ goals, onDelete }) {
  return (
    <>
      <GoalCount count={goals.length} />

      {!USE_FLATLIST ? (
        <ScrollView style={styles.listContainer} contentContainerStyle={styles.listContent}>
          {goals.length === 0 ? (
            <EmptyState />
          ) : (
            goals.map((item, index) => (
              <GoalItem
                key={item.id}
                text={item.text}
                index={index}
                onDelete={() => onDelete(item.id)}
              />
            ))
          )}
        </ScrollView>
      ) : (
        <FlatList
          style={styles.listContainer}
          data={goals}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={<EmptyState />}
          renderItem={({ item, index }) => (
            <GoalItem
              text={item.text}
              index={index}
              onDelete={() => onDelete(item.id)}
            />
          )}
        />
      )}
    </>
  );
}

const styles = StyleSheet.create({
  listContainer: {
    maxHeight: 300,
    borderWidth: 1,
    borderColor: SAND,
    borderRadius: 4,
  },
  listContent: { paddingBottom: 16 },
});