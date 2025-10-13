"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";

export default function StocksExplore() {
  const router = useRouter();

  // --- Demo data ---
  const mostBought = [
    { name: "TATSILV", price: 16.05, change: -0.54, changePercent: -3.25 },
    { name: "TATAGOLD", price: 11.81, change: -0.13, changePercent: -1.09 },
    { name: "PC Jeweller", price: 12.84, change: -0.11, changePercent: -0.85 },
    { name: "SILVERBEES", price: 153.92, change: -2.24, changePercent: -1.43 },
    { name: "HDFCGOLD", price: 51.24, change: -0.42, changePercent: -0.81 },
    { name: "NIPPSILVER", price: 67.1, change: -0.88, changePercent: -1.29 },
  ];

  const gainers = [
    { name: "Divi's Labs", price: 6474.5, change: 342.5, changePercent: 5.59, volume: "16,51,908" },
    { name: "Cipla", price: 1561.8, change: 48.7, changePercent: 3.22, volume: "14,95,524" },
    { name: "PNB", price: 117.24, change: 2.94, changePercent: 2.57, volume: "4,08,46,119" },
    { name: "Infosys", price: 1685.3, change: 36.5, changePercent: 2.21, volume: "11,54,234" },
    { name: "TCS", price: 3910.2, change: 70.4, changePercent: 1.83, volume: "9,02,567" },
  ];

  const losers = [
    { name: "Zomato", price: 161.2, change: -5.4, changePercent: -3.24, volume: "22,84,135" },
    { name: "Paytm", price: 392.5, change: -11.8, changePercent: -2.92, volume: "15,66,431" },
    { name: "Tata Steel", price: 142.6, change: -3.1, changePercent: -2.13, volume: "18,24,565" },
    { name: "Adani Power", price: 653.4, change: -12.2, changePercent: -1.83, volume: "8,45,322" },
    { name: "ITC", price: 432.8, change: -7.1, changePercent: -1.62, volume: "12,12,334" },
  ];

  const volumeShockers = [
    { name: "Yes Bank", price: 26.5, change: 0.8, changePercent: 3.11, volume: "9,80,34,211" },
    { name: "Vodafone Idea", price: 13.9, change: 0.2, changePercent: 1.46, volume: "8,22,67,189" },
    { name: "Suzlon Energy", price: 45.7, change: 0.5, changePercent: 1.11, volume: "7,41,92,156" },
    { name: "JP Power", price: 19.3, change: -0.3, changePercent: -1.54, volume: "6,14,75,233" },
    { name: "RattanIndia", price: 98.2, change: 1.2, changePercent: 1.24, volume: "5,44,12,867" },
  ];

  const newStocks = [
    { name: "NovaTech", price: 312.5, change: 12.4, changePercent: 4.13 },
    { name: "GreenVolt Energy", price: 152.7, change: 7.1, changePercent: 4.88 },
    { name: "FinEdge Finance", price: 87.9, change: -1.2, changePercent: -1.35 },
    { name: "AeroWorks", price: 271.4, change: 9.8, changePercent: 3.75 },
    { name: "MedLife Pharma", price: 193.2, change: 2.6, changePercent: 1.37 },
  ];

  const newsStocks = [ 
    { 
      logo: "https://assets-netstorage.groww.in/stock-assets/logos2/TCS.webp", 
      name: "Tata Consultancy Services", 
      changePercent: -1.09, 
      headline: "Dismissing YSRCP leaders’ allegations on allocation of prime land to IT giants, Andhra govt defends policy.", 
      source: "The Hindu", 
      time: "2 hours ago", 
    }, 
    { 
      logo: "https://assets-netstorage.groww.in/stock-assets/logos2/TCS.webp", 
      name: "Tata Consultancy Services", 
      changePercent: -1.09, 
      headline: "The TDP-led NDA government in Andhra Pradesh is committed to developing Visakhapatnam as the financial capital.", 
      source: "The Hindu", 
      time: "3 hours ago", 
    }, 
    { logo: "https://assets-netstorage.groww.in/stock-assets/logos2/TCS.webp", 
      name: "Tata Consultancy Services", 
      changePercent: -1.09, 
      headline: "In Q2 FY26, Infosys is projected to deliver a robust revenue performance, outpacing TCS with higher growth.", 
      source: "The Hindu BusinessLine", 
      time: "3 hours ago", 
    }, 
    { 
      logo: "https://assets-netstorage.groww.in/stock-assets/logos2/TCS.webp", 
      name: "Tata Consultancy Services", 
      changePercent: -1.09, 
      headline: "TCS and Infosys expected to show solid Q2 results amid improving tech demand and large deal wins.", 
      source: "The Hindu BusinessLine", 
      time: "3 hours ago", 
    }, 
  ];

  const [activeTab, setActiveTab] = useState("Gainers");

  const getActiveData = () => {
    if (activeTab === "Losers") return losers;
    if (activeTab === "Volume shockers") return volumeShockers;
    return gainers;
  };

  const activeData = getActiveData();

  const handleNavigate = (name) => {
    const formattedName = name.replace(/\s+/g, "-");
    router.push(`/dashboard/${formattedName}`);
  };

  return (
    <div className="w-full p-8 bg-[#0d0f10] min-h-screen text-gray-200 space-y-10">
      {/* === MOST BOUGHT + INVESTMENTS === */}
      <div className="flex justify-between gap-6">
        {/* Most Bought Stocks */}
        <div className="w-8/12">
          <h2 className="text-xl font-semibold mb-4 text-gray-100">
            Most bought stocks on TradeX
          </h2>
          <div className="grid grid-cols-3 gap-4">
            {mostBought.map((stock, i) => (
              <motion.div
                key={stock.name}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                onClick={() => handleNavigate(stock.name)}
                className="cursor-pointer rounded-xl border border-gray-800 bg-[#111315] p-4 hover:border-emerald-500 transition-all duration-300 hover:-translate-y-1"
              >
                <div className="text-gray-100 font-medium mb-1">{stock.name}</div>
                <div className="text-gray-50 text-lg font-semibold mb-1">
                  ₹{stock.price}
                </div>
                <div
                  className={`text-sm font-medium ${
                    stock.change < 0 ? "text-red-400" : "text-emerald-400"
                  }`}
                >
                  {stock.change} ({stock.changePercent}%)
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Your Investments */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="w-4/12 rounded-xl border border-gray-800 bg-[#111315] p-5 shadow"
        >
          <h2 className="text-xl font-semibold mb-4 text-gray-100">
            Your investments
          </h2>
          <div className="mb-4">
            <div className="text-gray-400 text-base mb-1">Current</div>
            <div className="text-3xl font-bold text-gray-100">₹52</div>
          </div>
          <div className="flex flex-col gap-2 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-400">1D returns</span>
              <span className="text-emerald-400 font-medium">₹0.52 (1.01%)</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Total returns</span>
              <span className="text-red-400 font-medium">-₹37.44 (41.79%)</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Invested</span>
              <span className="text-gray-100 font-semibold">₹90</span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* === TOP MARKET MOVERS === */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-xl border border-gray-800 bg-[#111315] p-6 shadow"
      >
        <h2 className="text-xl font-semibold mb-4 text-gray-100">
          Top market movers
        </h2>

        {/* Tabs */}
        <div className="flex gap-3 mb-4">
          {["Gainers", "Losers", "Volume shockers"].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-1 rounded-full font-medium transition-all ${
                activeTab === tab
                  ? "bg-emerald-500 text-black"
                  : "border border-gray-700 text-gray-400 hover:text-emerald-400"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Table */}
        <table className="w-full text-sm">
          <thead className="text-gray-500 border-b border-gray-800">
            <tr>
              <th className="text-left py-2">Company</th>
              <th className="text-left py-2">Market price (1D)</th>
              <th className="text-left py-2">Volume</th>
            </tr>
          </thead>
          <tbody>
            {activeData.map((stock) => (
              <tr
                key={stock.name}
                onClick={() => handleNavigate(stock.name)}
                className="cursor-pointer border-b border-gray-800 hover:bg-[#1a1c1f] transition"
              >
                <td className="py-3 font-medium text-gray-200">{stock.name}</td>
                <td className="py-3 text-gray-300">
                  ₹{stock.price.toLocaleString()}{" "}
                  <span
                    className={`font-medium ${
                      stock.change < 0 ? "text-red-400" : "text-emerald-400"
                    }`}
                  >
                    {stock.change > 0 ? "+" : ""}
                    {stock.change} ({stock.changePercent}%)
                  </span>
                </td>
                <td className="py-3 text-gray-500">{stock.volume}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </motion.div>

      {/* === STOCKS LISTED TODAY === */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-xl border border-gray-800 bg-[#111315] p-6 shadow"
      >
        <h2 className="text-xl font-semibold mb-4 text-gray-100">
          Stocks listed today
        </h2>
        <div className="grid grid-cols-5 gap-4">
          {newStocks.map((stock) => (
            <div
              key={stock.name}
              onClick={() => handleNavigate(stock.name)}
              className="cursor-pointer rounded-xl border border-gray-800 bg-[#141618] p-4 text-center hover:border-emerald-500 transition-all duration-300 hover:-translate-y-1"
            >
              <div className="font-medium text-gray-100 mb-1">{stock.name}</div>
              <div className="text-gray-50 font-semibold text-lg mb-1">
                ₹{stock.price}
              </div>
              <div
                className={`text-sm font-medium ${
                  stock.change < 0 ? "text-red-400" : "text-emerald-400"
                }`}
              >
                {stock.change > 0 ? "+" : ""}
                {stock.change} ({stock.changePercent}%)
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* === STOCKS IN NEWS TODAY === */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-xl border border-gray-800 bg-[#111315] p-6 shadow"
      >
        <h2 className="text-xl font-semibold mb-6 text-gray-100">
          Stocks in news today
        </h2>
        <div className="grid grid-cols-2 gap-6">
          {newsStocks.map((news, idx) => (
            <div
              key={idx}
              className="cursor-pointer border border-gray-800 rounded-xl p-4 flex gap-4 bg-[#141618] hover:border-emerald-500 transition-all duration-300 hover:-translate-y-1"
            >
              <img
                src={news.logo}
                alt={news.name}
                className="w-12 h-12 rounded-md bg-[#0d0f10] object-contain"
              />
              <div className="flex-1">
                <div className="flex justify-between items-center mb-1">
                  <p className="font-semibold text-gray-100">{news.name}</p>
                  <p className="text-red-400 font-medium text-sm">
                    {news.changePercent}%
                  </p>
                </div>
                <p className="text-gray-400 text-sm mb-2 line-clamp-2">
                  {news.headline}
                </p>
                <p className="text-gray-500 text-xs">
                  {news.source} • {news.time}
                </p>
              </div>
            </div>
          ))}
        </div>
        <div className="text-emerald-400 font-medium text-sm mt-4 cursor-pointer hover:underline">
          See more news →
        </div>
      </motion.div>
    </div>
  );
}
