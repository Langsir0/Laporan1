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

// Data menu: nak tambah/buang set bento, ubah kat sini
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

// Senarai butang kategori (nama mesti sama dengan category dalam MENU_DATA)
const CATEGORIES = ["Semua", "Ayam", "Ikan", "Daging", "Vegetarian"];

export default function MenuScreen({ navigation }) {
  // Kategori yang tengah dipilih
  const [selectedCategory, setSelectedCategory] = useState("Semua");

  // Tapis senarai ikut kategori (kira semula bila kategori berubah je)
  const filteredData = useMemo(
    () =>
      selectedCategory === "Semua"
        ? MENU_DATA
        : MENU_DATA.filter((item) => item.category === selectedCategory),
    [selectedCategory],
  );

  // Tekan kad -> pergi skrin Detail, hantar item sebagai params
  const handlePressItem = (item) => {
    navigation.navigate("Detail", { item });
  };

  return (
    // Tak letak 'top' sebab header navigator dah handle ruang atas
    <SafeAreaView style={styles.container} edges={["bottom", "left", "right"]}>
      <Text style={styles.title}>Menu Bento Express</Text>

      {/* Butang tapis kategori */}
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

      {/* Senarai set bento */}
      <FlatList
        data={filteredData}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <FoodCard item={item} onPress={() => handlePressItem(item)} />
        )}
        // Papar mesej ni kalau kategori takde item
        ListEmptyComponent={
          <Text style={styles.empty}>Tiada set bento dalam kategori ini.</Text>
        }
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
}

// ===== Gaya (style) =====
const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 16,
    backgroundColor: "#FEF2F4", // warna latar
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#4A1F2C",
    marginBottom: 12,
  },
  chipRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginBottom: 12,
  },

  // Butang kategori (tak aktif)
  chip: {
    minHeight: 40,
    paddingHorizontal: 16,
    borderRadius: 20,
    borderWidth: 1.5,
    borderColor: "#D14D72",
    justifyContent: "center",
    marginRight: 8,
    marginBottom: 8,
    backgroundColor: "#FCC8D1",
  },

  // Butang kategori (aktif)
  chipActive: {
    backgroundColor: "#D14D72",
  },

  chipText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#A8294F",
  },

  chipTextActive: {
    color: "#FFFFFF",
  },

  listContent: { paddingVertical: 4, paddingBottom: 24 },

  empty: { textAlign: "center", color: "#7A4F5C", marginTop: 32 },
});