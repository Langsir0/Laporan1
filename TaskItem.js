import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { COLORS, STATUS } from "../constants/theme";
import { formatDate } from "../utils/date";

export default function TaskItem({ task, onToggle, onDelete }) {
  const done = task.status === STATUS.DONE;
  return (
    <View style={[styles.row, done && { opacity: 0.65 }]}>
      <TouchableOpacity
        onPress={() => onToggle(task.id)}
        style={[styles.check, done && styles.checkOn]}
        accessibilityLabel={`Tandakan ${task.title} siap`}
      >
        {done && <Text style={styles.tick}>✓</Text>}
      </TouchableOpacity>

      <View style={{ flex: 1 }}>
        <Text style={[styles.title, done && styles.strike]}>{task.title}</Text>
        <View style={styles.metaRow}>
          <Text style={styles.meta}>Tarikh: {formatDate(task.date)}</Text>
          <View style={[styles.pill, { backgroundColor: done ? COLORS.primary : COLORS.accent }]}>
            <Text style={styles.pillText}>{task.status}</Text>
          </View>
        </View>
      </View>

      <TouchableOpacity style={styles.del} onPress={() => onDelete(task)}>
        <Text style={styles.delText}>Padam</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: "row", alignItems: "center", gap: 12, paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: COLORS.border },
  check: { width: 26, height: 26, borderRadius: 6, borderWidth: 2, borderColor: COLORS.primary, alignItems: "center", justifyContent: "center" },
  checkOn: { backgroundColor: COLORS.primary },
  tick: { color: COLORS.text, fontWeight: "700" },
  title: { fontSize: 16, color: COLORS.text },
  strike: { textDecorationLine: "line-through" },
  metaRow: { flexDirection: "row", alignItems: "center", gap: 8, marginTop: 4 },
  meta: { fontSize: 12, color: COLORS.muted },
  pill: { paddingVertical: 2, paddingHorizontal: 8, borderRadius: 99 },
  pillText: { fontSize: 11, fontWeight: "700", color: COLORS.text },
  del: { paddingVertical: 6, paddingHorizontal: 10, borderRadius: 6, borderWidth: 1, borderColor: COLORS.danger },
  delText: { color: COLORS.danger, fontSize: 13, fontWeight: "600" },
});
