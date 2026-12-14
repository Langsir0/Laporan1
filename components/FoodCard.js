import React, { useState } from "react";
import { View, Text, Image, StyleSheet, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { colors, shadow } from "../theme/theme";

// Format harga kepada "RM 12.90"
export const formatPrice = (value) => `RM ${Number(value).toFixed(2)}`;

export default function FoodCard({ item, onPress }) {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.85}>
      {imageFailed ? (
        <View style={[styles.image, styles.placeholder]}>
          <Ionicons name="fast-food-outline" size={34} color={colors.primaryDark} />
        </View>
      ) : (
        <Image
          source={item.image}
          style={styles.image}
          onError={() => setImageFailed(true)}
        />
      )}

      <View style={styles.info}>
        <Text style={styles.category}>{item.category}</Text>
        <Text style={styles.name} numberOfLines={2}>
          {item.name}
        </Text>
        <View style={styles.pricePill}>
          <Text style={styles.price}>{formatPrice(item.price)}</Text>
        </View>
      </View>

      <View style={styles.arrow}>
        <Ionicons name="chevron-forward" size={18} color={colors.white} />
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 12,
    marginBottom: 16,
    backgroundColor: colors.surface,
    borderRadius: 24,
    flexDirection: "row",
    alignItems: "center",
    ...shadow,
  },
  image: { width: 92, height: 92, borderRadius: 18, backgroundColor: colors.card },
  placeholder: { alignItems: "center", justifyContent: "center" },
  info: { flex: 1, marginLeft: 14 },
  category: {
    fontSize: 11,
    fontWeight: "700",
    letterSpacing: 0.8,
    textTransform: "uppercase",
    color: colors.muted,
  },
  name: { fontSize: 16, fontWeight: "700", color: colors.text, marginTop: 2 },
  pricePill: {
    alignSelf: "flex-start",
    marginTop: 8,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    backgroundColor: colors.card,
  },
  price: { fontSize: 14, fontWeight: "700", color: colors.primaryDark },
  arrow: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: colors.primary,
    alignItems: "center",
    justifyContent: "center",
    marginLeft: 8,
  },
});
