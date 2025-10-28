import { createContext, useEffect, useState } from "react";
import { getCartItems, addCartItem, deleteCartItem } from "../api/crudApi";

export const CartContext = createContext();

const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);

  // 🧠 Fetch cart items on mount
  useEffect(() => {
    async function fetchCart() {
      try {
        const data = await getCartItems();
        setCartItems(data);
      } catch (error) {
        console.error("Error fetching cart:", error);
      }
    }
    fetchCart();
  }, []);

  // 🛒 Add item to cart + save to CrudCrud
  const addToCart = async (product) => {
    const existing = cartItems.find(
      (item) =>
        item.id === product.id && item.selectedSize === product.selectedSize
    );

    if (existing) {
      // locally update quantity
      const updated = cartItems.map((item) =>
        item.id === product.id && item.selectedSize === product.selectedSize
          ? { ...item, quantity: item.quantity + 1 }
          : item
      );
      setCartItems(updated);
    } else {
      const newItem = { ...product, quantity: 1 };
      const saved = await addCartItem(newItem);
      setCartItems((prev) => [...prev, saved]);
    }
  };

  // 🧹 Remove item from cart
  const removeItem = async (id) => {
    try {
      await deleteCartItem(id);
      setCartItems((prev) => prev.filter((item) => item._id !== id));
    } catch (error) {
      console.error("Error removing cart item:", error);
    }
  };

  return (
    <CartContext.Provider value={{ cartItems, addToCart, removeItem }}>
      {children}
    </CartContext.Provider>
  );
};

export default CartProvider;
