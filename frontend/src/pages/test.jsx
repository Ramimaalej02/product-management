import { useEffect, useState } from "react";
import axios from "axios";
import ReactApexChart from "react-apexcharts";
import { CalendarDays } from "lucide-react";
import { useTheme } from "../Contexts/themes";

const OrderChart = () => {
  const { darkMode } = useTheme();

  const [chartData, setChartData] = useState({
    series: [{ name: "Orders", data: [] }],
    categories: []
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchOrderData = async () => {
      try {
        const token = localStorage.getItem("token") || sessionStorage.getItem("token");
        if (!token) throw new Error("Authentication token not found");

        const response = await axios.get("http://localhost:8080/orders/monthly", {
          headers: { Authorization: `Bearer ${token}` }
        });

        const data = response.data;

        const categories = data.map(item =>
          new Date(item.month).toLocaleString("default", { month: "short" })
        );
        const seriesData = data.map(item => item.count);

        setChartData({
          series: [{ name: "Orders", data: seriesData }],
          categories
        });
      } catch (error) {
        console.error("Error fetching order data:", error);
        setError(error.response?.data?.message || error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchOrderData();
  }, []);

  const chartOptions = {
    chart: {
      type: "bar",
      height: 350,
      toolbar: { show: false },
      foreColor: darkMode ? "#ffffff" : "#000000",
    },
    plotOptions: {
      bar: { columnWidth: "40%", borderRadius: 2 }
    },
    dataLabels: { enabled: false },
    xaxis: {
      categories: chartData.categories,
      axisTicks: { show: false },
      axisBorder: { show: false },
      labels: {
        style: {
          colors: darkMode ? "#ffffff" : "#000000",
          fontSize: "12px",
          fontFamily: "inherit"
        }
      }
    },
    yaxis: {
      labels: {
        style: {
          colors: darkMode ? "#ffffff" : "#000000",
          fontSize: "12px",
          fontFamily: "inherit"
        }
      }
    },
    grid: {
      borderColor: darkMode ? "#444444" : "#e0e0e0",
      strokeDashArray: 3,
      xaxis: { lines: { show: true } },
      yaxis: { lines: { show: true } },
      padding: { top: 5, right: 20 }
    },
    colors: [darkMode ? "#ffffff" : "#000000"],
    tooltip: {
      theme: darkMode ? "dark" : "light"
    }
  };

  if (loading) {
    return (
      <div className={`flex justify-center items-center h-64 ${darkMode ? "text-gray-400" : "text-gray-600"}`}>
        Loading chart data...
      </div>
    );
  }
  return (
    <div className="w-full">
      <div className="flex items-center mb-6">
        <div className={`mr-3 p-2 rounded-lg ${darkMode ? "bg-gray-800" : "bg-gray-100"}`}>
          <CalendarDays size={20} className={darkMode ? "text-white" : "text-gray-800"} />
        </div>
        <div>
          <h2 className={`text-lg font-bold ${darkMode ? "text-white" : "text-gray-800"}`}>Orders Per Month</h2>
          <p className={`text-sm mt-1 ${darkMode ? "text-gray-400" : "text-gray-600"}`}>
            Monthly order distribution
          </p>
        </div>
      </div>

      <div className="mt-2">
        {chartData.categories.length > 0 ? (
          <ReactApexChart
            options={chartOptions}
            series={chartData.series}
            type="bar"
            height={300}
          />
        ) : (
          <div className={`text-center py-10 ${darkMode ? "text-gray-500" : "text-gray-500"}`}>
            No data available
          </div>
        )}
      </div>
    </div>
  );
};

export default OrderChart;
