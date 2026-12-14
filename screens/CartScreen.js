import React, { useState, useEffect } from "react";
import { View, Text, FlatList, Image, Pressable, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import CustomButton from "../components/CustomButton";
import { formatPrice } from "../components/FoodCard";
import { useCart } from "../context/CartContext";
import { colors, shadow } from "../theme/theme";

export default function CartScreen({ navigation }) {
  const { cartItems, removeFromCart } = useCart();
  const [total, setTotal] = useState(0);

  // useEffect + reduce: kira jumlah keseluruhan setiap kali troli berubah
  useEffect(() => {
    const sum = cartItems.reduce((acc, i) => acc + i.price * i.quantity, 0);
    setTotal(sum);
  }, [cartItems]);

  // Hantar params merentasi tab: Tab "HomeTab" -> skrin "OrderSummary"
  const handleCheckout = () => {
    const totalQty = cartItems.reduce((acc, i) => acc + i.quantity, 0);
    navigation.navigate("HomeTab", {
      screen: "OrderSummary",
      params: {
        order: {
          name: `Pesanan Troli (${totalQty} set)`,
          spiceLabel: "Mengikut item",
          notes: "",
          quantity: totalQty,
          total,
          fromCart: true,
        },
      },
    });
  };

  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <Image source={item.image} style={styles.image} />
      <View style={styles.info}>
        <Text style={styles.name} numberOfLines={2}>
          {item.name}
        </Text>
        <Text style={styles.meta}>
          {item.quantity} x {formatPrice(item.price)} · {item.spiceLabel}
        </Text>
        <Text style={styles.subtotal}>
          {formatPrice(item.price * item.quantity)}
        </Text>
      </View>
      <Pressable
        onPress={() => removeFromCart(item.cartId)}
        accessibilityLabel={`Buang ${item.name}`}
        hitSlop={8}
        style={styles.trashBtn}
      >
        <Ionicons name="trash-outline" size={20} color={colors.primaryDark} />
      </Pressable>
    </View>
  );

  return (
    <SafeAreaView style={styles.container} edges={["top", "left", "right"]}>
      <Text style={styles.title}>Troli Anda</Text>

      <FlatList
        data={cartItems}
        keyExtractor={(item) => item.cartId}
        renderItem={renderItem}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.emptyBox}>
            <View style={styles.emptyCircle}>
              <Ionicons name="cart-outline" size={44} color={colors.primary} />
            </View>
            <Text style={styles.empty}>
              Troli kosong. Pilih set bento di tab Menu.
            </Text>
          </View>
        }
      />

      {cartItems.length > 0 && (
        <View style={styles.footer}>
          <View style={styles.totalRow}>
            <Text style={styles.totalLabel}>Jumlah Keseluruhan</Text>
            <Text style={styles.totalValue}>{formatPrice(total)}</Text>
          </View>
          <CustomButton title="Checkout" onPress={handleCheckout} />
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingHorizontal: 20, backgroundColor: colors.bg },
  title: {
    fontSize: 26,
    fontWeight: "800",
    color: colors.text,
    marginTop: 20,
    marginBottom: 16,
  },
  listContent: { paddingBottom: 16, flexGrow: 1 },
  card: {
    flexDirection: "row",
    alignItems: "center",
    padding: 12,
    marginBottom: 14,
    borderRadius: 22,
    backgroundColor: colors.surface,
    ...shadow,
  },
  image: { width: 68, height: 68, borderRadius: 16, backgroundColor: colors.card },
  info: { flex: 1, marginHorizontal: 12 },
  name: { fontSize: 15, fontWeight: "700", color: colors.text },
  meta: { fontSize: 12, color: colors.muted, marginTop: 2 },
  subtotal: {
    fontSize: 15,
    fontWeight: "800",
    color: colors.primaryDark,
    marginTop: 4,
  },
  trashBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.card,
    alignItems: "center",
    justifyContent: "center",
  },
  emptyBox: { alignItems: "center", marginTop: 72 },
  emptyCircle: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: colors.card,
    alignItems: "center",
    justifyContent: "center",
  },
  empty: { textAlign: "center", color: colors.muted, marginTop: 16 },
  footer: {
    paddingVertical: 14,
    borderTopWidth: 1,
    borderTopColor: colors.accent,
  },
  totalRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 12,
  },
  totalLabel: { fontSize: 15, fontWeight: "600", color: colors.muted },
  totalValue: { fontSize: 22, fontWeight: "800", color: colors.primaryDark },
});
