import React from "react";
import HeaderCartIcon from "./Components/HeaderCartIcon";
import ProductCard from "./Components/ProductCard";

function App() {
  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>Shopping Cart App</h1>

      {/* Cart Icon */}
      <HeaderCartIcon />

      {/* Deep Component */}
      <ProductCard />
    </div>
  );
}

export default App