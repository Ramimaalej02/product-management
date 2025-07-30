
import axios from "axios";
import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../Contexts/AuthContext";
import Table from "../components/table";
import { useTheme } from "../Contexts/themes";
export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { isLoggedIN, token } = useAuth();
  const navigate = useNavigate();
  const {darkMode}=useTheme();

  useEffect(() => {
    if (!isLoggedIN) {
      navigate("/login");
    } else {
      fetchOrders();
    }
  }, [isLoggedIN]);

  const fetchOrders = async () => {
    const token = localStorage.getItem("token") || sessionStorage.getItem("token");
    try {
      const response = await axios.get("http://localhost:8080/orders/", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setOrders(
        response.data.map((order) => ({
          id: order.id,
          clientName: order.Client?.name || "Unknown",
          orderDate: new Date(order.order_date).toLocaleDateString(),
          status: (
            <select
              value={order.status || ""}
              onChange={(e) => handleStatusChange(order.id, e.target.value)}
              className={`px-2 py-1 rounded-full text-xs font-semibold ${getStatusBadgeColor(
                order.status
              )}`}
            >
              {["pending", "delivered", "cancelled"].map((status) => (
                <option key={status} value={status}>
                  {status.charAt(0).toUpperCase() + status.slice(1)}
                </option>
              ))}
            </select>
          ),
          totalPrice: `$${order.price?.toFixed(2) || "0.00"}`,
        }))
      );
      setError(null);
      setLoading(false);
    } catch (error) {
      console.error("Error fetching orders:", error.response?.data || error.message);
      setError("Failed to load orders");
      setLoading(false);
    }
  };

  const handleStatusChange = async (orderId, newStatus) => {
    try {
      await axios.put(
        `http://localhost:8080/orders/${orderId}/`,
        { status: newStatus },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      setOrders((prevOrders) =>
        prevOrders.map((order) =>
          order.id === orderId
            ? {
                ...order,
                status: (
                  <select
                    value={newStatus}
                    onChange={(e) => handleStatusChange(orderId, e.target.value)}
                    className={`px-2 py-1 rounded-full text-xs font-semibold ${getStatusBadgeColor(
                      newStatus
                    )}`}
                  >
                    {["pending", "delivered", "cancelled"].map((status) => (
                      <option key={status} value={status}>
                        {status.charAt(0).toUpperCase() + status.slice(1)}
                      </option>
                    ))}
                  </select>
                ),
              }
            : order
        )
      );
    } catch (error) {
      console.error("Failed to update status:", error);
      alert("Failed to update status");
    }
  };

  const getStatusBadgeColor = (status) => {
    switch (status) {
      case "pending":
        return "bg-yellow-100 text-yellow-800";
      case "delivered":
        return "bg-green-100 text-green-800";
      case "cancelled":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <div className={`container mx-auto mt-15 px-4 py-8 ${darkMode ? "bg-black text-white" : ""}`}>
      <div className={`rounded-lg ${darkMode ? "bg-black border text-white border-gray-800" : "bg-white"}`}>
         <div className={`px-6 py-4 border-b flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 ${
          darkMode ? "border-gray-700" : "border-gray-200"
        }`}>
          <h2 className={`text-2xl font-semibold ${darkMode ? "text-white" : "text-gray-800"}`}>Orders List</h2>
          <Link
            to="/createorder"
            className="bg-green-600 hover:bg-green-700 py-2 px-4 text-white rounded-md text-sm transition duration-150"
          >
            Add Order
          </Link>
        </div>

        {loading ? (
          <div className="p-6 text-gray-500">Loading...</div>
        ) : error ? (
          <div className="p-6 text-red-500">{error}</div>
        ) : (
          <Table
            headers={["Order ID", "Client Name", "Order Date", "Status", "Total Price"]}
            data={orders}
          />
        )}
      </div>
    </div>
  );
}
