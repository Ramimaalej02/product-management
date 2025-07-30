import { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../Contexts/AuthContext";
import { motion } from "framer-motion";
import { BarChart2, DollarSign, ShoppingCart, Users, AlertTriangle } from "lucide-react";
import OrderChart from "./test";
import { useTheme } from "../Contexts/themes";
const Home = () => {
  const { darkMode } = useTheme();
  const [dashboardData, setDashboardData] = useState({
    totalSales: 0,
    totalOrders: 0,
    activeClients: 0,
    lowStockProducts: [],
    recentOrders: []
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const { isLoggedIN } = useAuth();
  const navigate = useNavigate();
  const token = localStorage.getItem("token") || sessionStorage.getItem("token");

  const StatCard = ({ icon: Icon, label, value, className = "" }) => (
    <motion.div
      className={`flex items-center p-5 rounded-xl border ${darkMode ? "bg-black border-gray-800 text-white" : "bg-white border-gray-200 text-gray-800"} ${className}`}
      whileHover={{ y: -5 }}
      transition={{ duration: 0.2 }}
    >
      <div className={`mr-4 p-3 rounded-lg ${darkMode ? "bg-black" : "bg-white"}`}>
        <Icon size={24} className={darkMode ? "text-white" : "text-gray-800"} />
      </div>
      <div>
        <h3 className={`text-sm font-medium uppercase tracking-wider ${darkMode ? "text-gray-400" : "text-gray-600"}`}>{label}</h3>
        <motion.p
          className="text-2xl font-bold mt-1"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          {value}
        </motion.p>
      </div>
    </motion.div>
  );

  const MinimalTable = ({ headers, data }) => (
    <div className={`overflow-hidden border rounded-xl ${darkMode ? "border-gray-800" : "border-gray-200"}`}>
      <table className="min-w-full divide-y">
        <thead className={darkMode ? "bg-black" : "bg-white"}>
          <tr>
            {headers.map((header, index) => (
              <th
                key={index}
                className={`px-4 py-3 text-left text-xs font-medium uppercase tracking-wider ${darkMode ? "text-gray-400" : "text-gray-700"}`}
              >
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className={darkMode ? "bg-black divide-gray-800" : "bg-white divide-gray-200"}>
          {data.map((row, rowIndex) => (
            <tr key={rowIndex} className={darkMode ? (rowIndex % 2 === 0 ? "bg-black" : "bg-gray-900") : (rowIndex % 2 === 0 ? "bg-white" : "bg-gray-50")}>
              {Object.values(row).map((cell, cellIndex) => (
                <td key={cellIndex} className={`px-4 py-3 text-sm whitespace-nowrap ${darkMode ? "text-white" : "text-gray-900"}`}>
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );

  useEffect(() => {
    if (!isLoggedIN) {
      navigate("/login");
      return;
    }

    const fetchDashboardData = async () => {
      try {
        if (!token) throw new Error(" unauthorizeds");

        const productsRes = await axios.get("http://localhost:8080/products");
        const products = Array.isArray(productsRes.data) ? productsRes.data : [];

        const [ordersRes, clientsRes] = await Promise.all([
          axios.get("http://localhost:8080/orders", {
            headers: { Authorization: `Bearer ${token}` }
          }),
          axios.get("http://localhost:8080/clients", {
            headers: { Authorization: `Bearer ${token}` }
          })
        ]);

        const orders = ordersRes.data;
        const clients = clientsRes.data;

        const parsedOrders = orders.map(order => {
          let items = order.product_items;
          if (typeof items === "string") {
            try {
              items = JSON.parse(items);
            } catch {
              items = [];
            }
          }
          return { ...order, product_items: items };
        });

        const totalSales = parsedOrders.reduce((sum, order) => {
          const orderTotal = order.product_items.reduce((acc, item) => {
            const product = products.find(p => p.id === item.id);
            return acc + (product?.price || 0) * (item.quantity || 0);
          }, 0);
          return sum + orderTotal;
        }, 0);

        const thirtyDaysAgo = new Date();
        thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
        const activeClients = new Set(
          parsedOrders
            .filter(o => new Date(o.order_date) >= thirtyDaysAgo)
            .map(o => o.cl_id)
        ).size;

        const lowStockProducts = products
          .filter(p => p.quantity < 10)
          .map(p => ({
            id: p.id,
            name: p.name,
            quantity: p.quantity,
            location: p.location || "N/A",
            price: p.price ? `$${p.price.toFixed(2)}` : "N/A"
          }));

        const recentOrders = parsedOrders.slice(0, 5).map(order => {
          const client = clients.find(c => c.id === order.cl_id);
          const total = order.product_items.reduce((sum, item) => {
            const product = products.find(p => p.id === item.id);
            return sum + (product?.price || 0) * (item.quantity || 0);
          }, 0);
          return {
            id: order.id,
            client: client?.name ,
            order_date: new Date(order.order_date).toLocaleDateString(),
            status: order.status ,
            total: total.toFixed(2)
          };
        });

        setDashboardData({
          totalSales: totalSales.toFixed(2),
          totalOrders: orders.length,
          activeClients,
          lowStockProducts,
          recentOrders
        });

        setLoading(false);
      } catch (err) {
        setError(err.message );
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, [isLoggedIN, navigate, token]);

  if (loading) return <div className={`text-center mt-10 ${darkMode ? "text-gray-400" : "text-gray-600"}`}>Loading...</div>;
  if (error)
    return (
      <div className={`text-center mt-10 ${darkMode ? "text-red-400" : "text-red-500"}`}>
        {error}
        <button onClick={() => window.location.reload()} className="ml-4 underline">
          Retry
        </button>
      </div>
    );

  return (
    <div className={`min-h-screen px-6 py-8 ${darkMode ? "bg-black text-white" : "bg-white text-gray-900"}`}>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 mb-6 h-50 mt-10">
        <StatCard icon={BarChart2} label="Total Sales" value={`$${dashboardData.totalSales}`} className="lg:col-span-1" />
        <StatCard icon={DollarSign} label="Profit" value={`$${(dashboardData.totalSales * 0.2).toFixed(2)}`} className="lg:col-span-1" />
        <StatCard icon={ShoppingCart} label="Total Orders" value={dashboardData.totalOrders} className="lg:col-span-1" />
        <StatCard icon={Users} label="Active Clients" value={dashboardData.activeClients} className="lg:col-span-1" />
        <StatCard icon={AlertTriangle} label="Low Stock" value={dashboardData.lowStockProducts.length} className="lg:col-span-1" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        <div className={`lg:col-span-2 p-5 rounded-xl border ${darkMode ? "bg-black border-gray-800" : "bg-white border-gray-200"}`}>
          <OrderChart />
        </div>

        <div className={`p-5 rounded-xl border ${darkMode ? "bg-black border-gray-800" : "bg-white border-gray-200"}`}>
          <div className="flex justify-between items-center mb-4">
            <h2 className={`text-lg font-bold ${darkMode ? "text-white" : "text-gray-800"}`}>Low Stock Products</h2>
            <span className="px-2 py-1 bg-red-50 text-red-700 text-xs font-medium rounded-full">
              {dashboardData.lowStockProducts.length} items
            </span>
          </div>
          <MinimalTable
            headers={["Product", "Stock", "Location"]}
            data={dashboardData.lowStockProducts.map(p => ({
              Product: p.name,
              Stock: <span className={p.quantity < 5 ? "text-red-600 font-medium" : ""}>{p.quantity}</span>,
              Location: p.location || "N/A"
            }))}
          />
        </div>
      </div>

      <div className={`p-5 rounded-xl border ${darkMode ? "bg-black border-gray-800" : "bg-white border-gray-200"}`}>
        <div className="flex justify-between items-center mb-4">
          <h2 className={`text-lg font-bold ${darkMode ? "text-white" : "text-gray-800"}`}>Recent Orders</h2>
          <button
            onClick={() => navigate("/orders")}
            className="text-sm hover:underline transition-colors"
          >
            View All →
          </button>
        </div>
        <MinimalTable
          headers={["Order ID", "Client", "Date", "Status", "Total"]}
          data={dashboardData.recentOrders.map(o => ({
            "Order ID": o.id,
            "Client": o.client,
            "Date": o.order_date,
            "Status": (
              <span className={`px-2 py-1 rounded-full text-xs ${o.status === "Completed"
                ? "bg-green-100 text-green-800"
                : "bg-yellow-100 text-yellow-800"
                }`}>
                {o.status}
              </span>
            ),
            "Total": `$${o.total}`
          }))}
        />
      </div>
    </div>
  );
};

export default Home;
