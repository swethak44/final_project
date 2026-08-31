import React, { useContext } from "react";
import { CartContext } from "../context/CartContext";

const Cart = () => {
  const { cartItems, removeFromCart, clearCart } = useContext(CartContext);

  if (cartItems.length === 0) {
    return <h2 className="text-center mt-5">Your cart is empty 🛒</h2>;
  }

  return (
    <div className="container mt-5">
      <h2>Your Shopping Cart</h2>
      {cartItems.map((item) => (
        <div key={item.id} className="d-flex justify-content-between align-items-center border p-2 my-2">
          <span>{item.name} (x{item.qty})</span>
          <span>{item.newPrice}</span>
          <button className="btn btn-danger btn-sm" onClick={() => removeFromCart(item.id)}>
            Remove
          </button>
        </div>
      ))}
      <button className="btn btn-warning mt-3" onClick={clearCart}>
        Clear Cart
      </button>
    </div>
  );
};

export default Cart;
