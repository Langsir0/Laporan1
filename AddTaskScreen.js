import { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from "react-native";
import { COLORS } from "../constants/theme";
import { today, isValidDate } from "../utils/date";

export default function AddTaskScreen({ onAdd }) {
  const [title, setTitle] = useState("");
  const [date, setDate] = useState(today());
  const [error, setError] = useState("");

  const submit = () => {
    if (!title.trim()) return setError("Tajuk tugasan wajib diisi.");
    if (!isValidDate(date))
      return setError("Tarikh mesti dalam format TTTT-BB-HH, contoh 2026-12-31.");
    onAdd({ title: title.trim(), date });
    setTitle("");
    setDate(today());
    setError("");
  };

  return (
    <View style={styles.card}>
      <Text style={styles.label}>Tajuk tugasan</Text>
      <TextInput
        style={styles.input}
        value={title}
        onChangeText={setTitle}
        placeholder="Contoh: Siapkan latihan Matematik"
      />

      <Text style={styles.label}>Tarikh (TTTT-BB-HH)</Text>
      <TextInput
        style={styles.input}
        value={date}
        onChangeText={setDate}
        placeholder="2026-12-31"
        keyboardType="numbers-and-punctuation"
        maxLength={10}
      />

      {!!error && <Text style={styles.error}>{error}</Text>}

      <TouchableOpacity style={styles.save} onPress={submit}>
        <Text style={styles.saveText}>Simpan tugasan</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: COLORS.surface, borderRadius: 10, padding: 14, borderWidth: 1, borderColor: COLORS.border },
  label: { fontWeight: "600", marginTop: 12, marginBottom: 6, color: COLORS.text },
  input: { borderWidth: 1, borderColor: COLORS.borderStrong, borderRadius: 8, padding: 10, fontSize: 16 },
  error: { color: COLORS.danger, marginTop: 8 },
  save: { marginTop: 16, backgroundColor: COLORS.primary, padding: 14, borderRadius: 8, alignItems: "center" },
  saveText: { color: COLORS.text, fontWeight: "600", fontSize: 15 },
});
