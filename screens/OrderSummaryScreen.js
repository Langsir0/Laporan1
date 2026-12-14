import React, { useState } from "react";
import { View, Text, Alert, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import CustomButton from "../components/CustomButton";
import { formatPrice } from "../components/FoodCard";
import { useCart } from "../context/CartContext";

function SummaryRow({ label, value, bold }) {
  return (
    <View style={styles.row}>
      <Text style={styles.rowLabel}>{label}</Text>
      <Text style={[styles.rowValue, bold && styles.rowValueBold]}>
        {value}
      </Text>
    </View>
  );
}

export default function OrderSummaryScreen({ route, navigation }) {
  const [sent, setSent] = useState(false);
  const { clearCart } = useCart();

  // TERIMA params (daripada DetailScreen atau CartScreen)
  const order = route.params?.order;

  if (!order) {
    return (
      <SafeAreaView style={styles.container}>
        <Text style={styles.errorText}>
          Data pesanan tidak diterima. Sila buat pesanan semula.
        </Text>
        <CustomButton
          title="Kembali ke Menu"
          onPress={() => navigation.popToTop()}
        />
      </SafeAreaView>
    );
  }

  const handleSend = () => {
    setSent(true);
    if (order.fromCart) clearCart(); // kosongkan troli selepas checkout
    Alert.alert(
      "Pesanan Berjaya!",
      `${order.name} sedang disediakan. Jumlah: ${formatPrice(order.total)}`,
      [{ text: "OK", onPress: () => navigation.popToTop() }],
    );
  };

  return (
    <SafeAreaView style={styles.container} edges={["bottom", "left", "right"]}>
      <Text style={styles.title}>Ringkasan Pesanan</Text>

      <View style={styles.card}>
        <SummaryRow label="Nama Set" value={order.name} bold />
        <SummaryRow label="Kuantiti" value={`${order.quantity}`} />
        <SummaryRow label="Tahap Pedas" value={order.spiceLabel} />
        <SummaryRow label="Nota Khas" value={order.notes || "Tiada nota"} />
        <View style={styles.divider} />
        <SummaryRow
          label="Jumlah Harga"
          value={formatPrice(order.total)}
          bold
        />
      </View>

      <View style={styles.actions}>
        <CustomButton
          title={sent ? "Pesanan Dihantar" : "Hantar Pesanan"}
          onPress={handleSend}
          disabled={sent}
        />
        <CustomButton
          title="Kembali ke Menu"
          variant="outline"
          onPress={() => navigation.popToTop()}
          style={styles.secondaryAction}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: "#FEF2F4" },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#4A1F2C",
    marginBottom: 16,
  },
  card: {
    padding: 16,
    borderRadius: 16,
    backgroundColor: "#FCC8D1",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.12,
    shadowRadius: 6,
    elevation: 3,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 8,
  },
  rowLabel: { flex: 1, fontSize: 15, color: "#7A4F5C" },
  rowValue: { flex: 2, fontSize: 15, color: "#4A1F2C", textAlign: "right" },
  rowValueBold: { fontWeight: "700", color: "#A8294F" },
  divider: { height: 1, backgroundColor: "#FFABAB", marginVertical: 8 },
  actions: { marginTop: 24 },
  secondaryAction: { marginTop: 12 },
  errorText: { fontSize: 16, color: "#4A1F2C", marginBottom: 16 },
});
