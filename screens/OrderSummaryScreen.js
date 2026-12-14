import React, { useState } from "react";
import { View, Text, Alert, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import CustomButton from "../components/CustomButton";
import { formatPrice } from "../components/FoodCard";
import { useCart } from "../context/CartContext";
import { colors, shadow } from "../theme/theme";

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
      <View style={styles.iconCircle}>
        <Ionicons
          name={sent ? "checkmark-circle" : "receipt-outline"}
          size={44}
          color={colors.primary}
        />
      </View>
      <Text style={styles.title}>Ringkasan Pesanan</Text>

      <View style={styles.card}>
        <SummaryRow label="Nama Set" value={order.name} bold />
        <SummaryRow label="Kuantiti" value={`${order.quantity}`} />
        <SummaryRow label="Tahap Pedas" value={order.spiceLabel} />
        <SummaryRow label="Nota Khas" value={order.notes || "Tiada nota"} />
        <View style={styles.divider} />
        <View style={styles.totalRow}>
          <Text style={styles.totalLabel}>Jumlah Harga</Text>
          <Text style={styles.totalValue}>{formatPrice(order.total)}</Text>
        </View>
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
  container: { flex: 1, padding: 20, backgroundColor: colors.bg },
  iconCircle: {
    alignSelf: "center",
    width: 88,
    height: 88,
    borderRadius: 44,
    backgroundColor: colors.card,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 8,
  },
  title: {
    fontSize: 24,
    fontWeight: "800",
    color: colors.text,
    textAlign: "center",
    marginTop: 14,
    marginBottom: 20,
  },
  card: {
    padding: 20,
    borderRadius: 24,
    backgroundColor: colors.surface,
    ...shadow,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 8,
  },
  rowLabel: { flex: 1, fontSize: 15, color: colors.muted },
  rowValue: { flex: 2, fontSize: 15, color: colors.text, textAlign: "right" },
  rowValueBold: { fontWeight: "700", color: colors.primaryDark },
  divider: { height: 1, backgroundColor: colors.accent, marginVertical: 10 },
  totalRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  totalLabel: { fontSize: 16, fontWeight: "700", color: colors.text },
  totalValue: { fontSize: 24, fontWeight: "800", color: colors.primaryDark },
  actions: { marginTop: 28 },
  secondaryAction: { marginTop: 12 },
  errorText: { fontSize: 16, color: colors.text, marginBottom: 16 },
});
