import axios from "axios";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../Contexts/AuthContext";

export default function Users() {
  const [users, setUsers] = useState([]);
  const [adminInfo, setAdminInfo] = useState({ username: "", role: "" });
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [newUser, setNewUser] = useState({ username: "", password: "", role: "user" });

  const navigate = useNavigate();
  const { isLoggedIN, darkMode } = useAuth();
  const token = localStorage.getItem("token") || sessionStorage.getItem("token");

  const getRoleFromToken = () => {
    if (!token) return null;
    try {
      const payload = JSON.parse(atob(token.split(".")[1]));
      return payload.role;
    } catch (err) {
      return null;
    }
  };

  const fetchDashboard = async () => {
    const role = getRoleFromToken();

    if (!role) {
      setError("Invalid token: no role found.");
      setLoading(false);
      return;
    }

    const endpoint =
      role === "admin"
        ? "http://localhost:8080/accounts/adminDashboard"
        : "http://localhost:8080/accounts/dashboard";

    try {
      const response = await axios.get(endpoint, {
        headers: { Authorization: `Bearer ${token}` },
      });

      const { users, message, user } = response.data;
      setUsers(users || []);
      setMessage(message || "");
      setAdminInfo(user || {});
      setError(null);
    } catch (err) {
      console.error("Fetch error:", err);
      setError(err.response?.data?.message || "Failed to load dashboard.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!token || !isLoggedIN) {
      navigate("/login");
      return;
    }

    fetchDashboard();
  }, [token, isLoggedIN]);

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this user?")) return;

    try {
      await axios.delete(`http://localhost:8080/accounts/admin/delete/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      fetchDashboard();
    } catch (err) {
      alert(err.response?.data?.message || "Delete failed.");
    }
  };

  const handleUpdate = async (id, updates) => {
    try {
      await axios.put(`http://localhost:8080/accounts/admin/update/${id}`, updates, {
        headers: { Authorization: `Bearer ${token}` },
      });
      fetchDashboard();
    } catch (err) {
      alert("Update failed.");
    }
  };

  if (loading) return <div className={`p-6 ${darkMode ? "text-white" : "text-black"}`}>Loading...</div>;
  if (error) return <div className={`p-6 ${darkMode ? "text-red-400" : "text-red-600"}`}>{error}</div>;

  return (
    <div className={`p-6 min-h-screen ${darkMode ? "bg-black text-white" : "bg-white text-black"}`}>
      <div className={`p-6 rounded-lg ${darkMode ? "bg-white" : "bg-white"}`}>
        <h1 className="text-2xl font-bold mb-4">Dashboard</h1>
        {message && <h1 className={`mb-4 ${darkMode ? "text-black" : "text-black"}`}>{message}</h1>}
        <p className="mb-6">
          Logged in as: <strong>{adminInfo.username}</strong> ({adminInfo.role})
        </p>

        {adminInfo.role === "admin" && (
          <>
           
           

            <h2 className="text-xl font-semibold mb-4 ">All Users</h2>
            {users.length > 0 ? (
              <div className="overflow-x-auto">
                <table className="w-full ml-25">
                  <thead>
                    <tr className={`${darkMode ? "border-white" : "border-gray-200"} border-b`}>
                      <th className="text-left p-3">Username</th>
                      <th className="text-left p-3">Role</th>
                      <th className="text-left p-3">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {users.map((user) => (
                      <tr key={user.id} className={`${darkMode ? "border-gray-700" : "border-gray-200"} border-b`}>
                        <td className="p-3">{user.username}</td>
                        <td className="p-3">{user.role}</td>
                        <td className="p-3 space-x-2">
                          <button
                            onClick={() =>
                              handleUpdate(user.id, {
                                username: prompt("New username:", user.username) || user.username,
                                role: prompt("New role (user/admin):", user.role) || user.role,
                              })
                            }
                            className={`px-3 py-1 rounded ${darkMode ? "bg-gray-700 hover:bg-gray-600" : "bg-gray-200 hover:bg-gray-300"}`}
                          >
                            Edit
                          </button>
                          <button
                            onClick={() => handleDelete(user.id)}
                            className={`px-3 py-1 rounded ${darkMode ? "bg-gray-700 hover:bg-gray-600" : "bg-gray-200 hover:bg-gray-300"}`}
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <p className={`${darkMode ? "text-gray-400" : "text-gray-500"}`}>No users found.</p>
            )}
          </>
        )}

        {adminInfo.role === "user" && (
          <div className={`p-6 rounded-lg text-center ${darkMode ? "bg-gray-800" : "bg-gray-100"}`}>
            <h2 className="text-xl font-semibold mb-2">Welcome, {adminInfo.username}!</h2>
            <p className={darkMode ? "text-gray-300" : "text-gray-600"}>
              You have user-level access to the system.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}