import React, { useState, useEffect } from "react";
import { View, Text, FlatList, Image, Pressable, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import CustomButton from "../components/CustomButton";
import { formatPrice } from "../components/FoodCard";
import { useCart } from "../context/CartContext";

export default function CartScreen({ navigation }) {
  const { cartItems, removeFromCart } = useCart();
  const [total, setTotal] = useState(0); // jumlah keseluruhan

  // Kira jumlah setiap kali troli berubah
  useEffect(() => {
    const sum = cartItems.reduce((acc, i) => acc + i.price * i.quantity, 0);
    setTotal(sum);
  }, [cartItems]);

  // Checkout: pergi ke tab "HomeTab" -> skrin "OrderSummary"
  const handleCheckout = () => {
    // Jumlah semua kuantiti dalam troli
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
          fromCart: true, // tanda ni pesanan dari troli (troli dikosongkan lepas hantar)
        },
      },
    });
  };

  // Paparan satu item dalam troli
  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <Image source={item.image} style={styles.image} />
      <View style={styles.info}>
        <Text style={styles.name} numberOfLines={2}>
          {item.name}
        </Text>
        <Text style={styles.meta}>
          {item.quantity} x {formatPrice(item.price)}
        </Text>
        <Text style={styles.meta}>{item.spiceLabel}</Text>
        <Text style={styles.subtotal}>
          {formatPrice(item.price * item.quantity)}
        </Text>
      </View>
      {/* Butang buang item */}
      <Pressable
        onPress={() => removeFromCart(item.cartId)}
        accessibilityLabel={`Buang ${item.name}`}
        hitSlop={8}
      >
        <Ionicons name="trash-outline" size={24} color="#A8294F" />
      </Pressable>
    </View>
  );

  return (
    <SafeAreaView style={styles.container} edges={["top", "left", "right"]}>
      <Text style={styles.title}>Troli Anda</Text>

      {/* Senarai item troli */}
      <FlatList
        data={cartItems}
        keyExtractor={(item) => item.cartId}
        renderItem={renderItem}
        contentContainerStyle={styles.listContent}
        // Paparan bila troli kosong
        ListEmptyComponent={
          <View style={styles.emptyBox}>
            <Ionicons name="cart-outline" size={56} color="#CCCCCC" />
            <Text style={styles.empty}>
              Troli kosong. Pilih set bento di tab Menu.
            </Text>
          </View>
        }
      />

      {/* Bahagian bawah (jumlah + checkout), hanya muncul kalau ada item */}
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

// ===== Gaya (style) =====
const styles = StyleSheet.create({
  container: { flex: 1, paddingHorizontal: 16, backgroundColor: "#FEF2F4" },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#4A1F2C",
    marginTop: 16,
    marginBottom: 12,
  },
  listContent: { paddingBottom: 16, flexGrow: 1 },
  // Kad item
  card: {
    flexDirection: "row",
    alignItems: "center",
    padding: 12,
    marginBottom: 12,
    borderRadius: 12,
    backgroundColor: "#FCC8D1",
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.12,
    shadowRadius: 6,
  },
  image: { width: 64, height: 64, borderRadius: 8, backgroundColor: "#FEF2F4" },
  info: { flex: 1, marginHorizontal: 12 },
  name: { fontSize: 15, fontWeight: "bold", color: "#4A1F2C" },
  meta: { fontSize: 12, color: "#7A4F5C", marginTop: 2 },
  subtotal: { fontSize: 14, fontWeight: "700", color: "#A8294F", marginTop: 4 },
  // Troli kosong
  emptyBox: { alignItems: "center", marginTop: 64 },
  empty: { textAlign: "center", color: "#7A4F5C", marginTop: 12 },
  // Bahagian bawah
  footer: {
    paddingVertical: 12,
    borderTopWidth: 1,
    borderTopColor: "#FFABAB",
  },
  totalRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 12,
  },
  totalLabel: { fontSize: 16, fontWeight: "700", color: "#4A1F2C" },
  totalValue: { fontSize: 20, fontWeight: "bold", color: "#A8294F" },
});