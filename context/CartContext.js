import React, { createContext, useContext, useState } from "react";

// Context supaya Tab "Menu" dan Tab "Troli" berkongsi senarai troli yang sama
const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState([]);

  // Tambah item (setiap entri diberi cartId unik)
  const addToCart = (entry) =>
    setCartItems((prev) => [
      ...prev,
      { ...entry, cartId: `${Date.now()}-${prev.length}` },
    ]);

  const removeFromCart = (cartId) =>
    setCartItems((prev) => prev.filter((i) => i.cartId !== cartId));

  const clearCart = () => setCartItems([]);

  return (
    <CartContext.Provider
      value={{ cartItems, addToCart, removeFromCart, clearCart }}
    >
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);
