import { useState, useEffect } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";
import Input from "../components/Input";

export default function UpdateProduct() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState({
    name: "",
    category: "",
    location: "",
    price: "",
  });
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  const fetchProduct = async () => {
    try {
      const response = await axios.get(`http://localhost:8080/products/${id}`);
      if (response.data && response.data.name !== undefined) {
        setProduct({
          name: response.data.name,
          category: response.data.category_id,
          location: response.data.location,
          price: response.data.price,
        });
      } else {
        setError("Invalid product data received");
      }
    } catch (err) {
      console.error("Error fetching product:", err);
      setError("Failed to fetch product details");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProduct();
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setProduct((prevProduct) => ({
      ...prevProduct,
      [name]: name === "price" || name === "category" ? Number(value) : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.put(`http://localhost:8080/products/${id}`, product);
      setSuccess("Product updated");
      setError("");
      navigate("/getAllProducts");
    } catch (err) {
      console.error("Error updating product:", err);
      setError("Failed to update product");
      setSuccess("");
    }
  };

  if (loading) {
    return <div className="text-center text-gray-500">Loading...</div>;
  }

  if (error) {
    return <div className="text-center text-red-500">{error}</div>;
  }

  return (
    <div className="max-w-2xl mx-auto p-6 bg-white rounded-lg shadow-md">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Update Product</h2>

      {success && (
        <div className="mb-4 p-4 bg-green-100 border border-green-400 text-green-700 rounded">
          {success}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        <Input
          label="Product Name"
          id="name"
          name="name"
          value={product.name}
          onChange={handleChange}
          required
        />
        <Input
          label="Category ID"
          id="category"
          name="category"
          type="number"
          value={product.category}
          onChange={handleChange}
          required
        />
        <Input
          label="Location"
          id="location"
          name="location"
          value={product.location}
          onChange={handleChange}
          required
        />
        <Input
          label="Price ($)"
          id="price"
          name="price"
          type="number"
          value={product.price}
          onChange={handleChange}
          step="0.01"
          required
        />
        <div className="flex items-center justify-between">
          <button
            type="button"
            onClick={() => navigate("/getAllProducts")}
            className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            Update Product
          </button>
        </div>
      </form>
    </div>
  );
}