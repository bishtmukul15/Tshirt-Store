import React, { useContext } from "react";
import { CartContext } from "../context/CartContext"; // ✅ use the correct context file

const Cart = () => {
  const { cartItems, removeItem } = useContext(CartContext);

  // 🧮 Calculate total price
  const total = cartItems.reduce(
    (sum, item) => sum + item.price * (item.quantity || 1),
    0
  );

  return (
    <div>
      <h1>Your Cart</h1>

      {cartItems.length === 0 ? (
        <p>Cart is empty 🛒</p>
      ) : (
        <ul>
          {cartItems.map((item) => (
            <li key={item._id || `${item.id}-${item.selectedSize}`}>
              <h3>{item.name}</h3>
              <p>Size: {item.selectedSize?.toUpperCase()}</p>
              <p>Price: ₹{item.price}</p>
              <p>Quantity: {item.quantity}</p>
              <p>Subtotal: ₹{item.price * (item.quantity || 1)}</p>
              <button onClick={() => removeItem(item._id)}>
                Remove from Cart
              </button>
            </li>
          ))}
        </ul>
      )}

      {cartItems.length > 0 && (
        <>
          <h2>Total: ₹{total}</h2>
        </>
      )}
    </div>
  );
};

export default Cart;
