// app/dashboard/stocks/[stockName]/page.js
"use client";

import { useParams } from "next/navigation";
import { Bell, Bookmark, Settings } from "lucide-react";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(LineElement, CategoryScale, LinearScale, PointElement, Tooltip, Legend);

export default function StockDetailPage() {
  const { stockName } = useParams();

  // mock stock data — later you can fetch from API
  const stockData = {
    name: stockName?.replace("-", " "),
    price: "₹678.95",
    change: "-2.15 (0.32%)",
  };

  const chartData = {
    labels: ["9:15", "10:00", "11:00", "12:00", "13:00", "14:00", "15:30"],
    datasets: [
      {
        label: "Price",
        data: [675, 680, 685, 682, 678, 680, 678],
        borderColor: "#ff4500",
        borderWidth: 2,
        fill: false,
        tension: 0.4,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    plugins: { legend: { display: false } },
    scales: { x: { display: true }, y: { display: true } },
  };

  return (
    <div className="flex flex-col lg:flex-row p-6 gap-6">
      {/* Left section (chart + info) */}
      <div className="flex-1 bg-white rounded-2xl shadow p-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="bg-gray-100 rounded-full w-12 h-12 flex items-center justify-center">
            <span className="text-xl font-bold">{stockName?.[0]?.toUpperCase()}</span>
          </div>
          <div>
            <h1 className="text-2xl font-semibold capitalize">{stockData.name}</h1>
            <p className="text-xl font-medium">{stockData.price}</p>
            <p className="text-sm text-red-500">{stockData.change}</p>
          </div>
          <div className="ml-auto flex gap-2">
            <button className="p-2 rounded-full hover:bg-gray-100">
              <Bell className="w-5 h-5" />
            </button>
            <button className="p-2 rounded-full hover:bg-gray-100">
              <Bookmark className="w-5 h-5" />
            </button>
            <button className="p-2 rounded-full hover:bg-gray-100">
              <Settings className="w-5 h-5" />
            </button>
          </div>
        </div>

        <Line data={chartData} options={chartOptions} />

        <div className="flex justify-center gap-4 mt-4">
          {["1D", "1W", "1M", "3M", "6M", "1Y", "3Y", "5Y"].map((period) => (
            <button
              key={period}
              className={`px-3 py-1 rounded-full ${
                period === "1D" ? "bg-gray-900 text-white" : "bg-gray-100"
              }`}
            >
              {period}
            </button>
          ))}
        </div>
      </div>

      {/* Right section (Buy/Sell panel) */}
      <div className="w-full lg:w-[350px] bg-white rounded-2xl shadow p-6">
        <div className="flex gap-4 mb-4">
          <button className="text-green-600 font-semibold border-b-2 border-green-600">
            BUY
          </button>
          <button className="text-gray-600">SELL</button>
        </div>

        <div className="space-y-3">
          <div className="flex gap-2">
            <button className="px-3 py-1 border rounded-full">Delivery</button>
            <button className="px-3 py-1 border rounded-full">Intraday</button>
            <button className="px-3 py-1 border rounded-full">MTF</button>
          </div>

          <div>
            <label className="text-sm text-gray-500">Qty NSE</label>
            <input
              type="number"
              placeholder="0"
              className="w-full border rounded-lg px-3 py-2 mt-1"
            />
          </div>

          <div>
            <label className="text-sm text-gray-500">Price Limit</label>
            <input
              type="number"
              placeholder="709.5"
              className="w-full border rounded-lg px-3 py-2 mt-1"
            />
          </div>

          <div className="flex justify-between text-sm text-gray-500 mt-2">
            <span>Balance: ₹0</span>
            <span>Approx req: ₹0</span>
          </div>

          <button className="w-full bg-green-600 text-white py-2 rounded-lg mt-4 hover:bg-green-700">
            Buy
          </button>
        </div>
      </div>
    </div>
  );
}
