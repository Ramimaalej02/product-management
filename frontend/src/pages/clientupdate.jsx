
import axios from "axios";
import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useAuth } from "../Contexts/AuthContext";
import Input from "../components/Input";

export default function ClientUpdate() {
  const { id } = useParams();
  const [client, setClient] = useState({ name: "", email: "" });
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
    fetchClient();
  }, [isLoggedIN, navigate, id]);

  const fetchClient = async () => {
    try {
      const response = await axios.get(`http://localhost:8080/clients/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setClient(response.data);
      setLoading(false);
    } catch (err) {
      setError("Failed to load client details");
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setClient((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    
    if (!client.name.trim()) {
      setError("Client name is required");
      return;
    }

    setIsSubmitting(true);
    
    try {
      await axios.put(
        `http://localhost:8080/clients/${id}`,
        client,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      );
      navigate("/clients");
    } catch (err) {
      console.error("Error updating client:", err);
      setError(
        err.response?.data?.message || 
        "Failed to update client"
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isLoggedIN) {
    return null;
  }

  if (loading) {
    return <div className="p-8 text-center">Loadin</div>;
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-2xl">
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-2xl font-semibold text-gray-800 mb-6">
          Update Client
        </h2>
        
        {error && (
          <div className="mb-4 p-3 bg-red-50 text-red-700 rounded-md">
            {error}
          </div>
        )}
        
        <form onSubmit={handleSubmit}>
          <Input
            label="Client Name"
            id="name"
            name="name"
            value={client.name}
            onChange={handleChange}
            placeholder="Enter client name"
            required
            autoFocus
          />
          <Input
            label="Email Address"
            id="email"
            name="email"
            type="email"
            value={client.email}
            onChange={handleChange}
            placeholder="Enter email address"
          />
          
          <div className="flex items-center justify-end space-x-3 pt-4">
            <button
              type="button"
              onClick={() => navigate("/clients")}
              className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
              disabled={isSubmitting}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:bg-blue-400"
              disabled={isSubmitting || !client.name.trim()}
            >
              {isSubmitting ? "updating" : "Update Client"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
