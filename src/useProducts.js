import { useState, useEffect } from "react";

export const useProducts = () => {
  const [products, setProducts] = useState([]);
  const [newProduct, setNewProduct] = useState({ name: "", price: "", stock: "" });

  // Fetch products from API
  const fetchProducts = () => {
    fetch("http://localhost:3000/products")
      .then((res) => res.json())
      .then((data) => setProducts(data))
      .catch((err) => console.error(err));
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // Add product
  const handleAddProduct = () => {
    if (!newProduct.name || !newProduct.price || !newProduct.stock) return;

    const productToAdd = {
      ...newProduct,
      price: parseFloat(newProduct.price),
      stock: parseInt(newProduct.stock),
    };

    fetch("http://localhost:3000/products", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(productToAdd),
    })
      .then((res) => res.json())
      .then((data) => {
        alert(`${data.name} added successfully!`);
        setNewProduct({ name: "", price: "", stock: "" });
        setProducts((prev) => [...prev, data]);
      })
      .catch((err) => console.error(err));
  };

  return { products, setProducts, newProduct, setNewProduct, handleAddProduct };
};


//

const handleAddProduct = () => {
  if (!newProduct.name || !newProduct.price || !newProduct.image) return;

  const productToAdd = {
    ...newProduct,
    price: parseFloat(newProduct.price),
  };

  fetch("http://localhost:3000/products", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(productToAdd),
  })
    .then((res) => res.json())
    .then((data) => {
      setProducts([...products, data]);
      setNewProduct({ name: "", price: "", image: "" });
    })
    .catch((err) => console.error(err));
};
