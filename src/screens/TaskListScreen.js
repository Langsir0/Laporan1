import { useState } from "react";
import { View, Text, FlatList, Alert, StyleSheet } from "react-native";
import FilterBar from "../components/FilterBar";
import TaskItem from "../components/TaskItem";
import { COLORS } from "../constants/theme";

export default function TaskListScreen({ tasks, onToggle, onDelete }) {
  const [filter, setFilter] = useState("Semua");
  const shown = tasks.filter((t) => filter === "Semua" || t.status === filter);

  const confirmDelete = (task) =>
    Alert.alert("Padam tugasan?", task.title, [
      { text: "Batal", style: "cancel" },
      { text: "Padam", style: "destructive", onPress: () => onDelete(task.id) },
    ]);

  return (
    <View style={styles.card}>
      <FilterBar value={filter} onChange={setFilter} />
      <FlatList
        data={shown}
        keyExtractor={(t) => t.id}
        renderItem={({ item }) => (
          <TaskItem task={item} onToggle={onToggle} onDelete={confirmDelete} />
        )}
        ListEmptyComponent={
          <Text style={styles.empty}>
            Tiada tugasan di sini. Tekan “Tambah tugasan” untuk mula.
          </Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  card: { flex: 1, backgroundColor: COLORS.surface, borderRadius: 10, padding: 14, borderWidth: 1, borderColor: COLORS.border },
  empty: { color: COLORS.muted, paddingVertical: 20 },
});
