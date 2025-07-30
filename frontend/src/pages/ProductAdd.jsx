import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Input from "../components/Input";

const ProductAdd = () => {
  const [product, setProduct] = useState({
    name: "",
    category_id: 0,
    quantity: 0,
    location: "",
    price: 0,
  });
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setProduct({
      ...product,
      [name]: name === "price" || name === "quantity" ? Number(value) : value,
    });
    setMessage("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.post("http://localhost:8080/products/", product);
      setMessage("Product added successfully.");
      setProduct({
        name: "",
        category_id: 0,
        quantity: 0,
        location: "",
        price: 0,
      });
      navigate("/getAllProducts");
    } catch (error) {
      console.error("Error adding product:", error);
      setMessage("Failed to add product.");
    }
  };

  return (
    <div className="max-w-md mx-auto p-6 mt-20 bg-white rounded-lg shadow-md">
      <h2 className="text-xl font-semibold text-gray-800 mb-4">Add New Product</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          label="Name"
          id="name"
          name="name"
          value={product.name}
          onChange={handleChange}
          required
        />
        <Input
          label="Category ID"
          id="category_id"
          name="category_id"
          type="number"
          value={product.category_id}
          onChange={handleChange}
          required
        />
        <Input
          label="Quantity"
          id="quantity"
          name="quantity"
          type="number"
          value={product.quantity}
          onChange={handleChange}
        />
        <Input
          label="Location"
          id="location"
          name="location"
          value={product.location}
          onChange={handleChange}
        />
        <Input
          label="Price"
          id="price"
          name="price"
          type="number"
          value={product.price}
          onChange={handleChange}
          step="0.01"
          required
        />
        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 focus:ring-2 focus:ring-blue-500"
        >
          Add Product
        </button>
      </form>
      {message && (
        <p
          className={`mt-4 text-sm ${
            message.includes("success") ? "text-green-600" : "text-red-600"
          }`}
        >
          {message}
        </p>
      )}
    </div>
  );
};

export default ProductAdd;