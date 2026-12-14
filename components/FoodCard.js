import React, { useState } from "react";
import { View, Text, Image, StyleSheet, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";

// Format harga kepada "RM 12.90"
export const formatPrice = (value) => `RM ${Number(value).toFixed(2)}`;

export default function FoodCard({ item, onPress }) {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.8}>
      {imageFailed ? (
        <View style={[styles.image, styles.placeholder]}>
          <Ionicons name="fast-food-outline" size={32} color="#A8294F" />
        </View>
      ) : (
        <Image
          source={item.image}
          style={styles.image}
          onError={() => setImageFailed(true)}
        />
      )}

      <View style={styles.info}>
        <Text style={styles.name} numberOfLines={2}>
          {item.name}
        </Text>
        <Text style={styles.price}>{formatPrice(item.price)}</Text>
      </View>

      <Ionicons name="chevron-forward" size={22} color="#A8294F" />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 12,
    marginBottom: 12,
    backgroundColor: "#FCC8D1",
    borderRadius: 12,
    flexDirection: "row",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.12,
    shadowRadius: 6,
    elevation: 3,
  },
  image: { width: 80, height: 80, borderRadius: 8, backgroundColor: "#FEF2F4" },
  placeholder: { alignItems: "center", justifyContent: "center" },
  info: { flex: 1, marginLeft: 14 },
  name: { fontSize: 16, fontWeight: "bold", color: "#4A1F2C" },
  price: { fontSize: 14, color: "#A8294F", fontWeight: "600", marginTop: 6 },
});
