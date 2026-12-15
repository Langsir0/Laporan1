import { useState } from "react";
import {
  SafeAreaView,
  View,
  Text,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  StatusBar,
  StyleSheet,
} from "react-native";
import TaskListScreen from "./src/screens/TaskListScreen";
import AddTaskScreen from "./src/screens/AddTaskScreen";
import { COLORS, STATUS } from "./src/constants/theme";
import { today } from "./src/utils/date";

const TABS = [
  ["list", "Senarai tugasan"],
  ["add", "Tambah tugasan"],
];

export default function App() {
  const [screen, setScreen] = useState("list");
  const [tasks, setTasks] = useState([
    { id: "1", title: "Siapkan laporan Sains", date: today(), status: STATUS.TODO },
    { id: "2", title: "Hantar borang kokurikulum", date: today(), status: STATUS.DONE },
  ]);

  const addTask = ({ title, date }) => {
    setTasks([{ id: String(Date.now()), title, date, status: STATUS.TODO }, ...tasks]);
    setScreen("list");
  };

  const toggleTask = (id) =>
    setTasks(
      tasks.map((t) =>
        t.id === id
          ? { ...t, status: t.status === STATUS.DONE ? STATUS.TODO : STATUS.DONE }
          : t
      )
    );

  const deleteTask = (id) => setTasks(tasks.filter((t) => t.id !== id));

  const doneCount = tasks.filter((t) => t.status === STATUS.DONE).length;

  return (
    <SafeAreaView style={styles.page}>
      <KeyboardAvoidingView
        style={styles.wrap}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <Text style={styles.h1}>Rekod tugasan pelajar</Text>
        <Text style={styles.sub}>
          {doneCount} daripada {tasks.length} tugasan siap
        </Text>

        <View style={styles.nav}>
          {TABS.map(([key, label]) => (
            <TouchableOpacity
              key={key}
              style={[styles.tab, screen === key && styles.tabOn]}
              onPress={() => setScreen(key)}
            >
              <Text style={styles.tabText}>{label}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {screen === "list" ? (
          <TaskListScreen tasks={tasks} onToggle={toggleTask} onDelete={deleteTask} />
        ) : (
          <AddTaskScreen onAdd={addTask} />
        )}
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: COLORS.bg, paddingTop: Platform.OS === "android" ? StatusBar.currentHeight : 0 },
  wrap: { flex: 1, padding: 16 },
  h1: { fontSize: 26, fontWeight: "700", color: COLORS.text },
  sub: { color: COLORS.muted, marginTop: 2, marginBottom: 16 },
  nav: { flexDirection: "row", gap: 8, marginBottom: 12 },
  tab: { flex: 1, padding: 12, borderRadius: 8, borderWidth: 1, borderColor: COLORS.primary, backgroundColor: COLORS.surface, alignItems: "center" },
  tabOn: { backgroundColor: COLORS.primary },
  tabText: { color: COLORS.text, fontWeight: "600" },
});
