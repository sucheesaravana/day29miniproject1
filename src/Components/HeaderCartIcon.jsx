import React, { useContext } from "react";
import { CartContext } from "../Contexts/CartContext";

const HeaderCartIcon = () => {
  const { itemCount } = useContext(CartContext);

  return (
    <div style={{ position: "relative", display: "inline-block" }}>
      <span style={{ fontSize: "24px" }}>🛒</span>

      <span
        style={{
          position: "absolute",
          top: "-8px",
          right: "-10px",
          background: "red",
          color: "white",
          borderRadius: "50%",
          padding: "4px 8px",
          fontSize: "12px",
        }}
      >
        {itemCount}
      </span>
    </div>
  );
};

export default HeaderCartIcon;