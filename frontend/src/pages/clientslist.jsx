
import axios from "axios";
import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../Contexts/AuthContext";
import Table from "../components/table";

import { useTheme } from "../Contexts/themes";
export default function ClientList() {
  const [clients, setClients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { isLoggedIN } = useAuth();
    const { darkMode } = useTheme();
  const navigate = useNavigate();
  const token = localStorage.getItem("token") || sessionStorage.getItem("token");

  useEffect(() => {
    if (!isLoggedIN) {
      navigate("/login");
      return;
    }
    fetchClients();
  }, [isLoggedIN, navigate]);

  const fetchClients = async () => {
    try {
      const response = await axios.get("http://localhost:8080/clients/", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setClients(
        response.data.map((client) => ({
          id: client.id,
          name: client.name,
          email: client.email,
        }))
      );
      setLoading(false);
    } catch (error) {
      setError(error.response?.data?.message || "Failed to load clients");
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to deletee")) return;

    try {
      await axios.delete(`http://localhost:8080/clients/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      fetchClients();
    } catch (error) {
      console.error("Error deleting client:", error);
      setError("Failed to delete client");
    }
  };

  const renderActions = (client) => (
    <div className="flex space-x-2">
      <Link
        to={`/clients/update/${client.id}`}
        className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded-md text-sm"
      >
        Edit
      </Link>
      <button
        onClick={() => handleDelete(client.id)}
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
    return <div className="p-8 text-center">Loading...</div>;
  }

  if (error) {
    return <div className="p-8 text-center text-red-500">{error}</div>;
  }

  return (
       <div className={`container mx-auto mt-15 px-4 py-8 ${darkMode ? "bg-black text-white" : ""}`}>
      <div className={`rounded-lg ${darkMode ? "bg-black border border-gray-800 text-white" : "bg-white"}`}>
         <div className={`px-6 py-4 border-b flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 ${
          darkMode ? "border-gray-700" : "border-gray-200"
        }`}>
         <h2 className={`text-2xl font-semibold ${darkMode ? "text-white" : "text-gray-800"}`}>Clients List</h2>
          <div className="flex flex-col sm:flex-row gap-2 sm:items-center w-full sm:w-auto">
            <Link
              to="/clients/add"
              className="bg-green-600 hover:bg-green-700 py-2 px-4 text-white rounded-md text-sm transition duration-150 ease-in-out"
            >
              Add Client
            </Link>
          </div>
        </div>

        <Table
          headers={["ID", "Name", "Email"]}
          data={clients}
          renderActions={renderActions}
        />
      </div>
    </div>
  );
}
