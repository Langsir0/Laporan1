import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  Image,
  TextInput,
  Pressable,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Alert,
  StyleSheet,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import CustomButton from "../components/CustomButton";
import { formatPrice } from "../components/FoodCard";
import { useCart } from "../context/CartContext";

// Pilihan tahap pedas: nak tambah/tukar, ubah kat sini
const SPICE_LEVELS = [
  { level: 1, label: "Level 1", desc: "Kurang pedas" },
  { level: 2, label: "Level 2", desc: "Sederhana" },
  { level: 3, label: "Level 3", desc: "Sangat pedas" },
];

// Had huruf untuk nota
const MAX_NOTE_LENGTH = 120;

export default function DetailScreen({ route, navigation }) {
  const [spiceLevel, setSpiceLevel] = useState(1); // tahap pedas dipilih
  const [notes, setNotes] = useState(""); // nota khas
  const [quantity, setQuantity] = useState(1); // kuantiti
  const [total, setTotal] = useState(0); // jumlah harga
  const { addToCart } = useCart();

  // Ambil item yang dihantar dari MenuScreen
  const item = route.params?.item;

  // Kira semula jumlah bila kuantiti / item berubah
  useEffect(() => {
    if (item) {
      setTotal(item.price * quantity);
    }
  }, [quantity, item]);

  // Kalau takde data item, tunjuk mesej error
  if (!item) {
    return (
      <SafeAreaView style={styles.container}>
        <Text style={styles.errorText}>
          Data makanan tidak diterima. Sila kembali ke menu.
        </Text>
        <CustomButton
          title="Kembali ke Menu"
          onPress={() => navigation.goBack()}
        />
      </SafeAreaView>
    );
  }

  // Teks tahap pedas, contoh: "Level 1 (Kurang pedas)"
  const selectedSpice = SPICE_LEVELS.find((s) => s.level === spiceLevel);
  const spiceLabel = `${selectedSpice.label} (${selectedSpice.desc})`;

  // Tambah ke troli, lepas tu balik ke menu
  const handleAddToCart = () => {
    addToCart({
      name: item.name,
      price: item.price,
      image: item.image,
      quantity,
      spiceLabel,
      notes: notes.trim(),
    });
    Alert.alert("Ditambah ke Troli", `${quantity} x ${item.name}`, [
      { text: "OK", onPress: () => navigation.goBack() },
    ]);
  };

  // Pesan terus: hantar data ke skrin OrderSummary
  const handleOrderNow = () => {
    navigation.navigate("OrderSummary", {
      order: {
        name: item.name,
        price: item.price,
        image: item.image,
        quantity,
        spiceLabel,
        notes: notes.trim(),
        total,
      },
    });
  };

  return (
    <SafeAreaView style={styles.safe} edges={["bottom", "left", "right"]}>
      {/* Elak keyboard tutup input (iOS) */}
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled"
        >
          {/* Gambar, nama, kategori, harga */}
          <Image source={item.image} style={styles.hero} resizeMode="cover" />

          <Text style={styles.title}>{item.name}</Text>
          <Text style={styles.category}>Kategori: {item.category}</Text>
          <Text style={styles.price}>{formatPrice(item.price)}</Text>

          {/* Pilih tahap pedas */}
          <Text style={styles.sectionLabel}>Tahap Pedas</Text>
          <View style={styles.spiceRow}>
            {SPICE_LEVELS.map(({ level, label, desc }) => {
              const active = level === spiceLevel;
              return (
                <Pressable
                  key={level}
                  onPress={() => setSpiceLevel(level)}
                  accessibilityRole="radio"
                  accessibilityState={{ selected: active }}
                  style={[
                    styles.spiceOption,
                    active && styles.spiceOptionActive,
                  ]}
                >
                  <Text
                    style={[
                      styles.spiceLabel,
                      active && styles.spiceTextActive,
                    ]}
                  >
                    {label}
                  </Text>
                  <Text
                    style={[styles.spiceDesc, active && styles.spiceTextActive]}
                  >
                    {desc}
                  </Text>
                </Pressable>
              );
            })}
          </View>

          {/* Tambah / kurang kuantiti (minimum 1) */}
          <Text style={styles.sectionLabel}>Kuantiti</Text>
          <View style={styles.qtyRow}>
            <Pressable
              onPress={() => setQuantity((q) => Math.max(1, q - 1))}
              accessibilityLabel="Kurangkan kuantiti"
            >
              <Ionicons name="remove-circle-outline" size={36} color="#D14D72" />
            </Pressable>
            <Text style={styles.qtyText}>{quantity}</Text>
            <Pressable
              onPress={() => setQuantity((q) => q + 1)}
              accessibilityLabel="Tambah kuantiti"
            >
              <Ionicons name="add-circle-outline" size={36} color="#D14D72" />
            </Pressable>
          </View>

          {/* Nota khas + kiraan huruf */}
          <Text style={styles.sectionLabel}>Nota Khas</Text>
          <TextInput
            style={styles.notesInput}
            value={notes}
            onChangeText={setNotes}
            placeholder="Contoh: Tanpa bawang, sos asing"
            placeholderTextColor="#A9A49C"
            multiline
            maxLength={MAX_NOTE_LENGTH}
            textAlignVertical="top"
          />
          <Text style={styles.counter}>
            {notes.length}/{MAX_NOTE_LENGTH}
          </Text>

          {/* Jumlah harga */}
          <View style={styles.totalRow}>
            <Text style={styles.totalLabel}>Jumlah</Text>
            <Text style={styles.totalValue}>{formatPrice(total)}</Text>
          </View>

          {/* Butang */}
          <CustomButton
            title="Pesan Sekarang"
            onPress={handleOrderNow}
            style={styles.confirmButton}
          />
          <CustomButton
            title="Tambah ke Troli"
            variant="outline"
            onPress={handleAddToCart}
            style={styles.secondButton}
          />
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

// ===== Gaya (style) =====
const styles = StyleSheet.create({
  flex: { flex: 1 },
  safe: { flex: 1, backgroundColor: "#FEF2F4" },
  container: { flex: 1, padding: 16, backgroundColor: "#FEF2F4" },
  content: { padding: 16 },
  hero: {
    width: "100%",
    height: 200, // tinggi gambar
    borderRadius: 16,
    backgroundColor: "#FCC8D1",
  },
  title: { fontSize: 22, fontWeight: "bold", color: "#4A1F2C", marginTop: 16 },
  category: { fontSize: 14, color: "#7A4F5C", marginTop: 4 },
  price: { fontSize: 20, fontWeight: "700", color: "#A8294F", marginTop: 8 },
  sectionLabel: {
    fontSize: 16,
    fontWeight: "700",
    color: "#4A1F2C",
    marginTop: 24,
    marginBottom: 10,
  },
  // Butang tahap pedas
  spiceRow: { flexDirection: "row" },
  spiceOption: {
    flex: 1,
    minHeight: 60,
    marginHorizontal: 4,
    paddingVertical: 10,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: "#D14D72",
    backgroundColor: "#FCC8D1",
    alignItems: "center",
    justifyContent: "center",
  },
  spiceOptionActive: { backgroundColor: "#D14D72" },
  spiceLabel: { fontSize: 15, fontWeight: "700", color: "#A8294F" },
  spiceDesc: { fontSize: 12, color: "#A8294F", marginTop: 2 },
  spiceTextActive: { color: "#FFFFFF" },
  // Kuantiti
  qtyRow: { flexDirection: "row", alignItems: "center" },
  qtyText: {
    minWidth: 48,
    textAlign: "center",
    fontSize: 20,
    fontWeight: "700",
    color: "#4A1F2C",
  },
  // Kotak nota
  notesInput: {
    minHeight: 90,
    padding: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#FFABAB",
    backgroundColor: "#FCC8D1",
    fontSize: 15,
    color: "#4A1F2C",
  },
  counter: {
    alignSelf: "flex-end",
    fontSize: 12,
    color: "#7A4F5C",
    marginTop: 4,
  },
  // Jumlah & butang
  totalRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 24,
  },
  totalLabel: { fontSize: 16, fontWeight: "700", color: "#4A1F2C" },
  totalValue: { fontSize: 22, fontWeight: "bold", color: "#A8294F" },
  confirmButton: { marginTop: 16 },
  secondButton: { marginTop: 12 },
  errorText: { fontSize: 16, color: "#4A1F2C", marginBottom: 16 },
});