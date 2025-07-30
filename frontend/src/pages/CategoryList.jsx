
import axios from "axios";
import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../Contexts/AuthContext";
import Table from "../components/table";
import { useTheme } from "../Contexts/themes";
export default function CategoryList() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
    const { darkMode } = useTheme();
  const [error, setError] = useState(null);
  const { isLoggedIN } = useAuth();
  const navigate = useNavigate();
  const token = localStorage.getItem("token") || sessionStorage.getItem("token");

  useEffect(() => {
    if (!isLoggedIN) {
      navigate("/login");
      return;
    }
    fetchCategories();
  }, [isLoggedIN, navigate]);

  const fetchCategories = async () => {
    try {
      const response = await axios.get("http://localhost:8080/categories/", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      setCategories(response.data.map(category => ({
        id: category.id,
        name: category.name,
      })));
      setLoading(false);
    } catch (error) {
      setError(error.response?.data?.message );
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete ")) return;

    try {
      await axios.delete(`http://localhost:8080/categories/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      fetchCategories();
    } catch (error) {
      console.error("Error deleting category:", error);
      setError("Failed to delete category. Please try again.");
    }
  };

  const renderActions = (category) => (
    <div className="flex space-x-2">
      <Link
        to={`/categories/update/${category.id}`}
        className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded-md text-sm"
      >
        Edit
      </Link>
      <button
        onClick={() => handleDelete(category.id)}
        className="bg-red-500 hover:bg-red-700 text-white py-1 px-3 rounded text-sm"
      >
        Delete
      </button>
    </div>
  );

  if (!isLoggedIN) {
    return null;
  }

  if (loading) {
    return <div className="p-8 text-center">Loading categories...</div>;
  }

  if (error) {
    return <div className="p-8 text-center text-red-500">{error}</div>;
  }

  return (
      <div className={`container mx-auto mt-15 px-4 py-8 ${darkMode ? "bg-black text-white" : ""}`}>
      <div className={`rounded-lg ${darkMode ? "bg-black border text-white border-gray-800" : "bg-white"}`}>
         <div className={`px-6 py-4 border-b flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 ${
          darkMode ? "border-gray-700" : "border-gray-200"
        }`}>
         <h2 className={`text-2xl font-semibold ${darkMode ? "text-white" : "text-gray-800"}`}>Categories</h2>
          <div className="flex flex-col sm:flex-row gap-2 sm:items-center w-full sm:w-auto">
            <Link
              to="/categories/add"
              className="bg-green-600 hover:bg-green-700 py-2 px-4 text-white rounded-md text-sm transition duration-150 ease-in-out"
            >
              Add Category
            </Link>
          </div>
        </div>

        <Table
          headers={['ID', 'Category Name']}
          data={categories}
          renderActions={renderActions}
        />
      </div>
    </div>
  );
}
