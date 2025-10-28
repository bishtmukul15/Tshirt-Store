import React, { useContext, useEffect, useState } from "react";
import { CartContext } from "../context/CartContext";
import { getProducts, addProduct } from "../api/crudApi";

const TshirtsForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    price: "",
  });
  const [tshirts, setTshirts] = useState([]);
  const [selectedSize, setSelectedSize] = useState("small");
  const { addToCart } = useContext(CartContext);

  // 🧠 Fetch Products on Mount
  useEffect(() => {
    async function fetchProducts() {
      try {
        const data = await getProducts();
        setTshirts(data);
      } catch (error) {
        console.error("Error fetching products:", error);
      }
    }
    fetchProducts();
  }, []);

  // 🧩 Handle Input Change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // 🧩 Handle Form Submit
  const handleForm = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.description || !formData.price) {
      alert("Please fill all fields!");
      return;
    }

    const newTshirt = {
      ...formData,
      brand: "Custom",
      sizes: { small: 5, medium: 3, large: 2 },
    };

    const saved = await addProduct(newTshirt);
    setTshirts((prev) => [...prev, saved]);
    setFormData({ name: "", description: "", price: "" });
  };

  // 🛒 Add to Cart (frontend logic only, API handled in CartContext)
  const handleAddToCart = (tshirt) => {
    const available = tshirt.sizes[selectedSize];
    if (available > 0) {
      addToCart({ ...tshirt, selectedSize });
    } else {
      alert(`Size ${selectedSize.toUpperCase()} is out of stock!`);
    }
  };

  return (
    <div>
      <h1>T-Shirt Store</h1>
      <form onSubmit={handleForm}>
        <input
          type="text"
          name="name"
          placeholder="T-shirt name"
          value={formData.name}
          onChange={handleChange}
        />
        <input
          type="text"
          name="description"
          placeholder="Description"
          value={formData.description}
          onChange={handleChange}
        />
        <input
          type="number"
          name="price"
          placeholder="Price"
          value={formData.price}
          onChange={handleChange}
        />
        <button type="submit">Add Tshirt</button>
      </form>

      <h3>Select Size:</h3>
      <select
        value={selectedSize}
        onChange={(e) => setSelectedSize(e.target.value)}
      >
        <option value="small">Small</option>
        <option value="medium">Medium</option>
        <option value="large">Large</option>
      </select>

      <h2>Available T-Shirts</h2>
      <ul>
        {tshirts.map((item) => (
          <li key={item._id}>
            <h3>{item.name}</h3>
            <p>{item.description}</p>
            <p>₹{item.price}</p>
            <p>
              Sizes Left → S:{item.sizes.small} | M:{item.sizes.medium} | L:
              {item.sizes.large}
            </p>
            <button onClick={() => handleAddToCart(item)}>Add to Cart</button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default TshirtsForm;
