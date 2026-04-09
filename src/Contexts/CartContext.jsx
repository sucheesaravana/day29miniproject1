import React, { createContext, useState } from "react";

// Create Context
export const CartContext = createContext();

// Provider Component
export const CartProvider = ({ children }) => {
  const [itemCount, setItemCount] = useState(0);

  const addItemToCart = () => {
    setItemCount((prev) => prev + 1);
  };

  return (
    <CartContext.Provider value={{ itemCount, addItemToCart }}>
      {children}
    </CartContext.Provider>
  );
};