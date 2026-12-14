import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";

import MenuScreen from "./screens/MenuScreen";
import DetailScreen from "./screens/DetailScreen";
import OrderSummaryScreen from "./screens/OrderSummaryScreen";
import CartScreen from "./screens/CartScreen";
import { CartProvider, useCart } from "./context/CartContext";
import { colors } from "./theme/theme";

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

// Stack di dalam tab "Menu": Menu -> Detail -> OrderSummary
function MenuStack() {
  return (
    <Stack.Navigator
      initialRouteName="Menu"
      screenOptions={{
        headerStyle: { backgroundColor: colors.primary },
        headerTintColor: colors.white,
        headerTitleStyle: { fontWeight: "bold", color: colors.white },
      }}
    >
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

// Bottom tab di luar. Dipisahkan supaya boleh guna useCart() untuk badge.
function Tabs() {
  const { cartItems } = useCart();

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false, // header sudah ada dalam Stack
        tabBarStyle: {
          backgroundColor: colors.surface,
          borderTopWidth: 0,
          height: 64,
          paddingBottom: 8,
          paddingTop: 6,
          elevation: 12,
        },
        tabBarLabelStyle: { fontWeight: "700", fontSize: 12 },
        tabBarBadgeStyle: { backgroundColor: colors.accent, color: colors.text },
        tabBarActiveTintColor: colors.primaryDark,
        tabBarInactiveTintColor: colors.muted,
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
          tabBarBadge: cartItems.length > 0 ? cartItems.length : undefined,
        }}
      />
    </Tab.Navigator>
  );
}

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
