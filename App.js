// ===== Import =====
import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";

// Semua skrin
import MenuScreen from "./screens/MenuScreen";
import DetailScreen from "./screens/DetailScreen";
import OrderSummaryScreen from "./screens/OrderSummaryScreen";
import CartScreen from "./screens/CartScreen";
// Context troli (simpan data troli untuk semua skrin)
import { CartProvider, useCart } from "./context/CartContext";

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

// Stack dalam tab "Menu": Menu -> Detail -> OrderSummary
function MenuStack() {
  return (
    <Stack.Navigator
      initialRouteName="Menu"
      // Warna header untuk semua skrin dalam stack ni
      screenOptions={{
        headerStyle: { backgroundColor: "#D14D72" },
        headerTintColor: "#FFFFFF",
        headerTitleStyle: { fontWeight: "bold", color: "#FFFFFF" },
      }}
    >
      {/* Tukar tajuk header kat sini */}
      <Stack.Screen
        name="Menu"
        component={MenuScreen}
        options={{ title: "Bento Express Menu" }}
      />
      <Stack.Screen
        name="Detail"
        component={DetailScreen}
        options={{ title: "Maklumat Pesanan" }}
      />
      <Stack.Screen
        name="OrderSummary"
        component={OrderSummaryScreen}
        options={{ title: "Ringkasan Pesanan" }}
      />
    </Stack.Navigator>
  );
}

// Tab bawah. Asing dari App supaya boleh guna useCart() untuk badge
function Tabs() {
  const { cartItems } = useCart();

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false, // header dah ada dalam Stack
        // Warna tab bar
        tabBarStyle: { backgroundColor: "#FCC8D1", borderTopColor: "#FFABAB" },
        tabBarBadgeStyle: { backgroundColor: "#FFABAB", color: "#4A1F2C" },
        tabBarActiveTintColor: "#A8294F",
        tabBarInactiveTintColor: "#7A4F5C",
        // Ikon tab: nak tukar ikon, ubah nama kat sini
        tabBarIcon: ({ focused, color, size }) => {
          const icons = {
            HomeTab: focused ? "restaurant" : "restaurant-outline",
            CartTab: focused ? "cart" : "cart-outline",
          };
          return (
            <Ionicons name={icons[route.name]} size={size} color={color} />
          );
        },
      })}
    >
      <Tab.Screen
        name="HomeTab"
        component={MenuStack}
        options={{ title: "Menu" }}
      />
      <Tab.Screen
        name="CartTab"
        component={CartScreen}
        options={{
          title: "Troli",
          // Badge tunjuk bilangan item, hilang kalau troli kosong
          tabBarBadge: cartItems.length > 0 ? cartItems.length : undefined,
        }}
      />
    </Tab.Navigator>
  );
}

// Komponen utama: bungkus semua dengan provider
export default function App() {
  return (
    <SafeAreaProvider>
      <CartProvider>
        <NavigationContainer>
          <Tabs />
        </NavigationContainer>
      </CartProvider>
    </SafeAreaProvider>
  );
}