import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { COLORS } from "../constants/theme";

const OPTIONS = ["Semua", "Belum siap", "Siap"];

export default function FilterBar({ value, onChange }) {
  return (
    <View style={styles.row}>
      {OPTIONS.map((f) => (
        <TouchableOpacity
          key={f}
          style={[styles.chip, value === f && styles.chipOn]}
          onPress={() => onChange(f)}
        >
          <Text style={styles.text}>{f}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: "row", gap: 6, marginBottom: 8 },
  chip: { paddingVertical: 6, paddingHorizontal: 12, borderRadius: 99, borderWidth: 1, borderColor: COLORS.primary },
  chipOn: { backgroundColor: COLORS.primary },
  text: { color: COLORS.text, fontSize: 13, fontWeight: "600" },
});
