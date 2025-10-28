// src/api/crudApi.js

const BASE_URL = "https://crudcrud.com/api/05b42ef7851e46f3a84f74cb002aacc5"; // ⚠️ replace with your crudcrud ID
// 🟢 Get all products
export async function getProducts() {
  const res = await fetch(`${BASE_URL}/products`);
  if (!res.ok) throw new Error("Failed to fetch products");
  return res.json();
}

// 🟢 Add a product
export async function addProduct(product) {
  const res = await fetch(`${BASE_URL}/products`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(product),
  });
  if (!res.ok) throw new Error("Failed to add product");
  return res.json();
}

// 🟢 Get all cart items
export async function getCartItems() {
  const res = await fetch(`${BASE_URL}/cart`);
  if (!res.ok) throw new Error("Failed to fetch cart items");
  return res.json();
}

// 🟢 Add item to cart
export async function addCartItem(item) {
  try {
    const res = await fetch(`${BASE_URL}/cart`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(item),
    });

    if (!res.ok) {
      const text = await res.text();
      throw new Error(`Failed to add item to cart: ${text}`);
    }

    return res.json();
  } catch (error) {
    console.error("❌ Error adding to cart:", error);
    throw error;
  }
}

// 🔴 Delete a cart item
export async function deleteCartItem(id) {
  const res = await fetch(`${BASE_URL}/cart/${id}`, { method: "DELETE" });
  if (!res.ok) throw new Error("Failed to delete item from cart");
}
