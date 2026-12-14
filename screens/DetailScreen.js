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
import { colors, shadow } from "../theme/theme";

const SPICE_LEVELS = [
  { level: 1, label: "Level 1", desc: "Kurang pedas" },
  { level: 2, label: "Level 2", desc: "Sederhana" },
  { level: 3, label: "Level 3", desc: "Sangat pedas" },
];

const MAX_NOTE_LENGTH = 120;

export default function DetailScreen({ route, navigation }) {
  const [spiceLevel, setSpiceLevel] = useState(1);
  const [notes, setNotes] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [total, setTotal] = useState(0);
  const { addToCart } = useCart();

  // TERIMA params daripada MenuScreen
  const item = route.params?.item;

  // useEffect: kira semula jumlah harga setiap kali kuantiti / item berubah
  useEffect(() => {
    if (item) {
      setTotal(item.price * quantity);
    }
  }, [quantity, item]);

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

  const selectedSpice = SPICE_LEVELS.find((s) => s.level === spiceLevel);
  const spiceLabel = `${selectedSpice.label} (${selectedSpice.desc})`;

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

  // HANTAR params ke OrderSummary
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
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled"
        >
          <Image source={item.image} style={styles.hero} resizeMode="cover" />

          <View style={styles.categoryPill}>
            <Text style={styles.categoryText}>{item.category}</Text>
          </View>
          <Text style={styles.title}>{item.name}</Text>
          <Text style={styles.price}>{formatPrice(item.price)}</Text>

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
                  <Ionicons
                    name={active ? "flame" : "flame-outline"}
                    size={20}
                    color={active ? colors.white : colors.primary}
                  />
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

          <Text style={styles.sectionLabel}>Kuantiti</Text>
          <View style={styles.qtyPill}>
            <Pressable
              onPress={() => setQuantity((q) => Math.max(1, q - 1))}
              accessibilityLabel="Kurangkan kuantiti"
            >
              <Ionicons name="remove-circle" size={38} color={colors.primary} />
            </Pressable>
            <Text style={styles.qtyText}>{quantity}</Text>
            <Pressable
              onPress={() => setQuantity((q) => q + 1)}
              accessibilityLabel="Tambah kuantiti"
            >
              <Ionicons name="add-circle" size={38} color={colors.primary} />
            </Pressable>
          </View>

          <Text style={styles.sectionLabel}>Nota Khas</Text>
          <TextInput
            style={styles.notesInput}
            value={notes}
            onChangeText={setNotes}
            placeholder="Contoh: Tanpa bawang, sos asing"
            placeholderTextColor={colors.muted}
            multiline
            maxLength={MAX_NOTE_LENGTH}
            textAlignVertical="top"
          />
          <Text style={styles.counter}>
            {notes.length}/{MAX_NOTE_LENGTH}
          </Text>
        </ScrollView>

        {/* Bar bawah tetap: jumlah + butang */}
        <View style={styles.footer}>
          <View style={styles.totalRow}>
            <Text style={styles.totalLabel}>Jumlah</Text>
            <Text style={styles.totalValue}>{formatPrice(total)}</Text>
          </View>
          <View style={styles.buttonRow}>
            <CustomButton
              title="Tambah ke Troli"
              variant="outline"
              onPress={handleAddToCart}
              style={styles.buttonHalf}
            />
            <CustomButton
              title="Pesan Sekarang"
              onPress={handleOrderNow}
              style={styles.buttonHalf}
            />
          </View>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  safe: { flex: 1, backgroundColor: colors.bg },
  container: { flex: 1, padding: 16, backgroundColor: colors.bg },
  content: { padding: 20, paddingBottom: 28 },
  hero: {
    width: "100%",
    height: 240,
    borderRadius: 28,
    backgroundColor: colors.card,
  },
  categoryPill: {
    alignSelf: "flex-start",
    marginTop: 18,
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
    backgroundColor: colors.card,
  },
  categoryText: {
    fontSize: 12,
    fontWeight: "700",
    color: colors.primaryDark,
    textTransform: "uppercase",
    letterSpacing: 0.8,
  },
  title: { fontSize: 24, fontWeight: "800", color: colors.text, marginTop: 8 },
  price: {
    fontSize: 20,
    fontWeight: "700",
    color: colors.primaryDark,
    marginTop: 4,
  },
  sectionLabel: {
    fontSize: 16,
    fontWeight: "700",
    color: colors.text,
    marginTop: 26,
    marginBottom: 12,
  },
  spiceRow: { flexDirection: "row" },
  spiceOption: {
    flex: 1,
    minHeight: 84,
    marginHorizontal: 4,
    paddingVertical: 10,
    borderRadius: 18,
    backgroundColor: colors.surface,
    borderWidth: 1.5,
    borderColor: colors.accent,
    alignItems: "center",
    justifyContent: "center",
  },
  spiceOptionActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  spiceLabel: {
    fontSize: 14,
    fontWeight: "700",
    color: colors.primaryDark,
    marginTop: 4,
  },
  spiceDesc: { fontSize: 11, color: colors.muted, marginTop: 2 },
  spiceTextActive: { color: colors.white },
  qtyPill: {
    alignSelf: "flex-start",
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 32,
    backgroundColor: colors.card,
  },
  qtyText: {
    minWidth: 56,
    textAlign: "center",
    fontSize: 20,
    fontWeight: "800",
    color: colors.text,
  },
  notesInput: {
    minHeight: 96,
    padding: 14,
    borderRadius: 18,
    borderWidth: 1.5,
    borderColor: colors.accent,
    backgroundColor: colors.surface,
    fontSize: 15,
    color: colors.text,
  },
  counter: {
    alignSelf: "flex-end",
    fontSize: 12,
    color: colors.muted,
    marginTop: 4,
  },
  footer: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 12,
    backgroundColor: colors.surface,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    ...shadow,
  },
  totalRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  totalLabel: { fontSize: 15, fontWeight: "600", color: colors.muted },
  totalValue: { fontSize: 24, fontWeight: "800", color: colors.primaryDark },
  buttonRow: { flexDirection: "row" },
  buttonHalf: { flex: 1, marginHorizontal: 4 },
  errorText: { fontSize: 16, color: colors.text, marginBottom: 16 },
});
