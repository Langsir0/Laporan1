import React, { useState, useMemo } from "react";
import {
  View,
  Text,
  FlatList,
  Pressable,
  StyleSheet,
  Image,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import FoodCard from "../components/FoodCard";
import { colors } from "../theme/theme";

const MENU_DATA = [
  {
    id: "1",
    name: "Chicken Teriyaki Bento",
    price: 18.9,
    category: "Ayam",
    image: require("../assets/set_A.jpeg"),
  },
  {
    id: "2",
    name: "Beef Yakiniku Bento",
    price: 22.5,
    category: "Daging",
    image: require("../assets/set_B.jpeg"),
  },
  {
    id: "3",
    name: "Salmon Butter Bento",
    price: 18.9,
    category: "Ikan",
    image: require("../assets/set_C.jpeg"),
  },
  {
    id: "4",
    name: "Veggie Tofu Bento",
    price: 15,
    category: "Vegetarian",
    image: require("../assets/set_D.jpeg"),
  },
];

const CATEGORIES = ["Semua", "Ayam", "Ikan", "Daging", "Vegetarian"];

export default function MenuScreen({ navigation }) {
  // State kategori yang sedang dipilih
  const [selectedCategory, setSelectedCategory] = useState("Semua");

  // Tapis senarai mengikut kategori (dikira semula hanya bila kategori berubah)
  const filteredData = useMemo(
    () =>
      selectedCategory === "Semua"
        ? MENU_DATA
        : MENU_DATA.filter((item) => item.category === selectedCategory),
    [selectedCategory],
  );

  // Skrin 1 -> Skrin 2: hantar objek makanan terpilih sebagai route params
  const handlePressItem = (item) => {
    navigation.navigate("Detail", { item });
  };

  return (
    // edges tanpa 'top' kerana header navigator sudah mengendalikan ruang atas
    <SafeAreaView style={styles.container} edges={["bottom", "left", "right"]}>
      <Text style={styles.title}>Menu Bento Express</Text>
      <Text style={styles.subtitle}>Pilih set kegemaran anda hari ini</Text>

      {/* Butang penapis kategori */}
      <View style={styles.chipRow}>
        {CATEGORIES.map((cat) => {
          const active = cat === selectedCategory;
          return (
            <Pressable
              key={cat}
              onPress={() => setSelectedCategory(cat)}
              accessibilityRole="button"
              accessibilityState={{ selected: active }}
              style={[styles.chip, active && styles.chipActive]}
            >
              <Text style={[styles.chipText, active && styles.chipTextActive]}>
                {cat}
              </Text>
            </Pressable>
          );
        })}
      </View>

      {/* Senarai set bento; arrow function memastikan item yang betul dihantar */}
      <FlatList
        data={filteredData}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <FoodCard item={item} onPress={() => handlePressItem(item)} />
        )}
        ListEmptyComponent={
          <Text style={styles.empty}>Tiada set bento dalam kategori ini.</Text>
        }
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 20,
    backgroundColor: colors.bg,
  },
  title: { fontSize: 26, fontWeight: "800", color: colors.text },
  subtitle: { fontSize: 14, color: colors.muted, marginTop: 2, marginBottom: 16 },
  chipRow: { flexDirection: "row", flexWrap: "wrap", marginBottom: 8 },
  chip: {
    minHeight: 38,
    paddingHorizontal: 18,
    borderRadius: 19,
    justifyContent: "center",
    marginRight: 8,
    marginBottom: 8,
    backgroundColor: colors.card,
  },
  chipActive: { backgroundColor: colors.primary },
  chipText: { fontSize: 14, fontWeight: "600", color: colors.primaryDark },
  chipTextActive: { color: colors.white },
  listContent: { paddingTop: 8, paddingBottom: 24 },
  empty: { textAlign: "center", color: colors.muted, marginTop: 32 },
});
