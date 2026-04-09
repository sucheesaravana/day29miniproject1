import React, { useContext } from "react";
import { CartContext } from "../Contexts/CartContext";

const ProductCard = () => {
  const { addItemToCart } = useContext(CartContext);

  return (
    <div
      style={{
        border: "1px solid #ccc",
        padding: "15px",
        marginTop: "20px",
        width: "200px",
      }}
    >
      <h3>Product</h3>
      <p>Price: ₹500</p>

      <button onClick={addItemToCart}>
        Add to Cart
      </button>
    </div>
  );
};

export default ProductCard;