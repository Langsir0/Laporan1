import React, { createContext, useContext, useState } from "react";

// Context untuk berkongsi data troli antara halaman Menu dan Troli
const CartContext = createContext(null);

export function CartProvider({ children }) {
  // Simpan semua item yang dimasukkan ke dalam troli
  const [cartItems, setCartItems] = useState([]);

  // Tambah item ke dalam troli dan berikan ID unik kepada setiap item
  const addToCart = (entry) =>
    setCartItems((prev) => [
      ...prev,
      { ...entry, cartId: `${Date.now()}-${prev.length}` },
    ]);

  // Buang item daripada troli berdasarkan ID item
  const removeFromCart = (cartId) =>
    setCartItems((prev) => prev.filter((i) => i.cartId !== cartId));

  // Kosongkan semua item dalam troli
  const clearCart = () => setCartItems([]);

  // Kongsi senarai troli dan fungsi supaya boleh digunakan di halaman lain
  return (
    <CartContext.Provider
      value={{ cartItems, addToCart, removeFromCart, clearCart }}
    >
      {children}
    </CartContext.Provider>
  );
}

// Hook untuk memudahkan komponen mengakses fungsi dan data troli
export const useCart = () => useContext(CartContext);