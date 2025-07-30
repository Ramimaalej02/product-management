
import axios from "axios";
import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useAuth } from "../Contexts/AuthContext";
import Input from "../components/Input";

export default function CategoryUpdate() {
  const { id } = useParams();
  const [name, setName] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [loading, setLoading] = useState(true);
  const { isLoggedIN } = useAuth();
  const navigate = useNavigate();
  const token = localStorage.getItem("token") || sessionStorage.getItem("token");

  useEffect(() => {
    if (!isLoggedIN) {
      navigate("/login");
      return;
    }
    fetchCategory();
  }, [isLoggedIN, navigate, id]);

  const fetchCategory = async () => {
    try {
      const response = await axios.get(`http://localhost:8080/categories/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setName(response.data.name);
      setLoading(false);
    } catch (err) {
      setError("Failed to load ");
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    
    if (!name.trim()) {
      setError(" name is required");
      return;
    }

    setIsSubmitting(true);
    
    try {
      await axios.put(
        `http://localhost:8080/categories/${id}`,
        { name },
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      );
      navigate("/categories");
    } catch (err) {
      console.error("Error updating category:", err);
      setError(
        err.response?.data?.message || 
        "Failed to update "
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isLoggedIN) {
    return null;
  }

  if (loading) {
    return <div className="p-8 text-center">Loading </div>;
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-2xl">
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-2xl font-semibold text-gray-800 mb-6">
          Update Category
        </h2>
        
        {error && (
          <div className="mb-4 p-3 bg-red-50 text-red-700 rounded-md">
            {error}
          </div>
        )}
        
        <form onSubmit={handleSubmit}>
          <Input
            label="Category Name"
            id="name"
            name="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter category name"
            required
            autoFocus
          />
          
          <div className="flex items-center justify-end space-x-3 pt-4">
            <button
              type="button"
              onClick={() => navigate("/categories")}
              className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
              disabled={isSubmitting}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:bg-blue-400"
              disabled={isSubmitting || !name.trim()}
            >
              {isSubmitting ? "Updating..." : "Update Category"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
