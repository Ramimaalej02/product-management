
import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Input from "../components/Input";

const OrderAdd = () => {
  const [formData, setFormData] = useState({
    cl_id: "",
    order_date: "",
    status: "",
    product_items: []
  });
  const [allClients, setAllClients] = useState([]);
  const [allProducts, setAllProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const navigate = useNavigate();
  const token = localStorage.getItem("token") || sessionStorage.getItem("token");

  useEffect(() => {
    const fetchInitialData = async () => {
      try {
        if (!token) {
          throw new Error("Authentication token not found");
        }

        const [clientsResponse, productsResponse] = await Promise.all([
          axios.get("http://localhost:8080/clients", {
            headers: { Authorization: `Bearer ${token}` }
          }),
          axios.get("http://localhost:8080/products", {
            headers: { Authorization: `Bearer ${token}` }
          })
        ]);

        if (!clientsResponse.data || !Array.isArray(clientsResponse.data)) {
          throw new Error("Invalid clients data format");
        }

        if (!productsResponse.data || !Array.isArray(productsResponse.data)) {
          throw new Error("Invalid products data format");
        }

        setAllClients(clientsResponse.data);
        setAllProducts(productsResponse.data);
        setLoading(false);
      } catch (err) {
        console.error("Data loading error:", err);
        setError(err.response?.data?.message || err.message);
        setLoading(false);
      }
    };

    fetchInitialData();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    setError("");
  };

  const handleProductChange = (index, field, value) => {
    const updatedItems = [...formData.product_items];
    updatedItems[index] = {
      ...updatedItems[index],
      [field]: field === "quantity" ? parseInt(value) || 0 : value
    };
    setFormData(prev => ({
      ...prev,
      product_items: updatedItems
    }));
  };

  const addProductItem = () => {
    setFormData(prev => ({
      ...prev,
      product_items: [...prev.product_items, { product_id: "", quantity: 1 }]
    }));
  };

  const removeProductItem = (index) => {
    const updatedItems = formData.product_items.filter((_, i) => i !== index);
    setFormData(prev => ({
      ...prev,
      product_items: updatedItems
    }));
  };

  const validateForm = () => {
    if (!formData.cl_id) {
      return "Please select a client";
    }
    if (!formData.order_date) {
      return "Please select an order date";
    }
    if (!formData.status) {
      return "Please select a status";
    }
    if (formData.product_items.length === 0) {
      return "Please add at least one product";
    }
    for (const item of formData.product_items) {
      if (!item.product_id || item.quantity <= 0) {
        return "All products must have a valid selection and quantity";
      }
    }
    return null;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const validationError = validateForm();
    if (validationError) {
      setError(validationError);
      return;
    }

    try {
      if (!token) {
        throw new Error("Authentication token not found");
      }

      const orderData = {
        cl_id: parseInt(formData.cl_id),
        order_date: formData.order_date,
        status: formData.status,
        product_items: formData.product_items.map(item => ({
          id: parseInt(item.product_id),
          quantity: item.quantity
        }))
      };

      await axios.post("http://localhost:8080/orders", orderData, {
        headers: { Authorization: `Bearer ${token}` }
      });

      setSuccess("Order created successfully!");
      setTimeout(() => navigate("/orders"), 1500);
    } catch (err) {
      console.error("Order submission error:", err);
      setError(err.response?.data?.message || err.message);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="text-lg">Loading form data...</div>
      </div>
    );
  }

  if (error && (allClients.length === 0 || allProducts.length === 0)) {
    return (
      <div className="max-w-md mx-auto p-6 bg-white rounded-lg shadow mt-10">
        <h2 className="text-xl font-semibold mb-4">Create New Order</h2>
        <div className="text-red-500 mb-4">{error}</div>
        <button
          onClick={() => window.location.reload()}
          className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
        >
          Retry Loading Data
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto p-6 bg-white rounded-lg shadow mt-10">
      <h2 className="text-xl font-semibold mb-6">Create New Order</h2>
      
      {success && (
        <div className="mb-4 p-3 bg-green-100 text-green-700 rounded">
          {success}
        </div>
      )}
      
      {error && (
        <div className="mb-4 p-3 bg-red-100 text-red-700 rounded">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          label="Client"
          id="cl_id"
          name="cl_id"
          type="select"
          value={formData.cl_id}
          onChange={handleChange}
          options={[{ value: "", label: "Select Client" }, ...allClients.map(client => ({
            value: client.id,
            label: `${client.name} (${client.email})`
          }))]}
          required
        />
        <Input
          label="Order Date"
          id="order_date"
          name="order_date"
          type="date"
          value={formData.order_date}
          onChange={handleChange}
          required
        />
        <Input
          label="Status"
          id="status"
          name="status"
          type="select"
          value={formData.status}
          onChange={handleChange}
          options={[
            { value: "", label: "Select Status" },
            { value: "pending", label: "Pending" },
            { value: "processing", label: "Processing" },
            { value: "completed", label: "Completed" },
            { value: "cancelled", label: "Cancelled" }
          ]}
          required
        />
        <div className="border-t pt-4">
          <div className="flex justify-between items-center mb-2">
            <label className="font-medium">Products</label>
            <button
              type="button"
              onClick={addProductItem}
              className="px-3 py-1 bg-gray-200 rounded hover:bg-gray-300"
            >
              + Add Product
            </button>
          </div>

          {formData.product_items.map((item, index) => (
            <div key={index} className="flex space-x-2 mb-3">
              <Input
                id={`product_id_${index}`}
                name="product_id"
                type="select"
                value={item.product_id}
                onChange={(e) => handleProductChange(index, "product_id", e.target.value)}
                options={[{ value: "", label: "Select Product" }, ...allProducts.map(product => ({
                  value: product.id,
                  label: `${product.name} ($${product.price})`
                }))]}
                required
                className="flex-1"
              />
              <Input
                id={`quantity_${index}`}
                name="quantity"
                type="number"
                value={item.quantity}
                onChange={(e) => handleProductChange(index, "quantity", e.target.value)}
                required
                className="w-20"
                min="1"
              />
              <button
                type="button"
                onClick={() => removeProductItem(index)}
                className="px-3 py-2 bg-red-100 text-red-600 rounded hover:bg-red-200"
              >
                Remove
              </button>
            </div>
          ))}
        </div>

        <button
          type="submit"
          className="w-full py-2 px-4 bg-blue-500 text-white rounded hover:bg-blue-600 disabled:bg-gray-400"
          disabled={!formData.cl_id || !formData.order_date || !formData.status || formData.product_items.length === 0}
        >
          Create Order
        </button>
      </form>
    </div>
  );
};

export default OrderAdd;
