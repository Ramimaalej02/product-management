import axios from "axios";
import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../Contexts/AuthContext";
import Table from "../components/table";
import Input from "../components/Input";
import { useTheme } from "../Contexts/themes";

export default function ProductList() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showFilter, setShowFilter] = useState(false);
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [search, setSearch] = useState("");

  const { isLoggedIN } = useAuth();
  const navigate = useNavigate();
  const { darkMode } = useTheme();
  const token = localStorage.getItem("token") || sessionStorage.getItem("token");

  const fetchProducts = async () => {
    try {
      const response = await axios.get("http://localhost:8080/products/", {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      });
      setProducts(
        response.data.map((product) => ({
          id: product.id,
          name: product.name,
          category: product.category_id,
          location: product.location,
          price: `$${typeof product.price === "number" ? product.price.toFixed(2) : "N/A"}`,
        }))
      );
      setError(null);
    } catch (error) {
      console.error("Error fetching products:", error.response?.data || error.message);
      setError(error.response?.data?.message || "Failed to load products");
    } finally {
      setLoading(false);
    }
  };

  const handleFilter = async () => {
    try {
      const params = new URLSearchParams();
      if (minPrice !== "") params.append("min", minPrice);
      if (maxPrice !== "") params.append("max", maxPrice);

      const response = await axios.get(`http://localhost:8080/products/?${params.toString()}`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      setProducts(
        response.data.map((product) => ({
          id: product.id,
          name: product.name,
          category: product.category_id,
          location: product.location,
          price: `$${typeof product.price === "number" ? product.price.toFixed(2) : "N/A"}`,
        }))
      );
      setShowFilter(false);
      setError(null);
    } catch (error) {
      console.error("Error filtering products:", error);
      setError("Failed to filter products.");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this product?")) return;

    try {
      await axios.delete(`http://localhost:8080/products/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      await fetchProducts();
    } catch (error) {
      console.error("Error deleting product:", error);
      setError("Failed to delete product");
    }
  };

  useEffect(() => {
    const delayDebounce = setTimeout(async () => {
      try {
        if (search.trim() === "") {
          fetchProducts();
        } else {
          const encodedSearch = encodeURIComponent(search.trim());
          const response = await axios.get(
            `http://localhost:8080/products/search?name=${encodedSearch}&category=`,
            {
              headers: { Authorization: `Bearer ${token}` },
            }
          );
          setProducts(
            response.data.map((product) => ({
              id: product.id,
              name: product.name,
              category: product.category_id,
              location: product.location,
              price: `$${typeof product.price === "number" ? product.price.toFixed(2) : "N/A"}`,
            }))
          );
        }
        setError(null);
      } catch (error) {
        console.error("Error during search:", error);
        setError("Failed to search product");
      }
    }, 500);

    return () => clearTimeout(delayDebounce);
  }, [search]);

  const renderActions = (product) => (
    <div className="flex space-x-2">
      <Link
        to={`/update/${product.id}`}
        className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded-md text-sm"
      >
        Edit
      </Link>
      <button
        onClick={() => handleDelete(product.id)}
        className="bg-red-500 hover:bg-red-700 text-white py-1 px-3 rounded"
      >
        Delete
      </button>
    </div>
  );

  if (!isLoggedIN) {
    navigate("/login");
    return null;
  }

  if (loading) {
    return (
      <div className={`p-8 text-center ${darkMode ? "text-gray-400" : "text-gray-500"}`}>
        Loading...
      </div>
    );
  }

  return (
    <div className={`container mx-auto mt-15 px-4 py-8 ${darkMode ? "bg-black text-white" : ""}`}>
      <div className={`rounded-lg ${darkMode ? "bg-black border border-gray-800" : "bg-white"}`}>
        <div className={`px-6 py-4 border-b flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 ${
          darkMode ? "border-gray-700" : "border-gray-200"
        }`}>
          <h2 className={`text-2xl font-semibold ${darkMode ? "text-white" : "text-gray-800"}`}>
            Product List
          </h2>
          <div className="flex flex-col sm:flex-row gap-2 sm:items-center w-full sm:w-auto">
            <Input
              id="search"
              name="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by name"
              className="w-full sm:w-64"
            />
            <Link
              to="/addproduct"
              className="bg-green-600 hover:bg-green-700 py-2 px-4 text-white rounded-md text-sm transition duration-150 ease-in-out"
            >
              Add Product
            </Link>
          </div>
        </div>

        <div className="relative">
          <button
            onClick={() => setShowFilter(!showFilter)}
            className={`px-3 py-1 rounded-md text-sm m-4 ${
              darkMode
                ? "bg-gray-800 text-white hover:bg-gray-700"
                : "bg-gray-200 text-gray-800 hover:bg-gray-300"
            }`}
          >
            Filter
          </button>

          {showFilter && (
            <div
              className={`absolute z-10 mt-2 rounded-md shadow-lg p-4 space-y-2 ${
                darkMode ? "bg-black border border-gray-700" : "bg-white border border-gray-300"
              }`}
            >
              <Input
                id="minPrice"
                name="minPrice"
                type="number"
                value={minPrice}
                onChange={(e) => setMinPrice(e.target.value)}
                placeholder="Min price"
              />
              <Input
                id="maxPrice"
                name="maxPrice"
                type="number"
                value={maxPrice}
                onChange={(e) => setMaxPrice(e.target.value)}
                placeholder="Max price"
              />
              <button
                onClick={handleFilter}
                className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded-md text-sm w-full"
              >
                Apply Filter
              </button>
            </div>
          )}
        </div>

        {error && (
          <div className="p-8 text-center text-red-500">
            {error}
          </div>
        )}

        <Table
          headers={["ID", "Name", "Category", "Location", "Price"]}
          data={products}
          renderActions={renderActions}
        />
      </div>
    </div>
  );
}
