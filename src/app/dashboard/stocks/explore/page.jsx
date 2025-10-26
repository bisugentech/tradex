"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { TrendingUp, TrendingDown, ArrowUpRight, Activity, Newspaper, Filter, RefreshCw, Star, Plus } from "lucide-react";

export default function StocksExplore() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState("Gainers");
  const [watchlist, setWatchlist] = useState([]);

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
      headline: "Dismissing YSRCP leaders' allegations on allocation of prime land to IT giants, Andhra govt defends policy.", 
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

  const toggleWatchlist = (stockName) => {
    if (watchlist.includes(stockName)) {
      setWatchlist(watchlist.filter(s => s !== stockName));
    } else {
      setWatchlist([...watchlist, stockName]);
    }
  };

  // Calculate market summary
  const marketSummary = {
    totalGainers: gainers.length,
    totalLosers: losers.length,
    topGainer: gainers[0],
    topLoser: losers[0]
  };

  return (
    <div className="w-full p-8 min-h-screen text-gray-800 space-y-10 relative bg-gradient-to-br from-gray-50 via-white to-gray-100 overflow-auto">
      {/* Subtle grid pattern overlay */}
      <div className="absolute inset-0 opacity-[0.02]" style={{
        backgroundImage: `linear-gradient(rgba(0,0,0,0.03) 1px, transparent 1px),
                          linear-gradient(90deg, rgba(0,0,0,0.03) 1px, transparent 1px)`,
        backgroundSize: '50px 50px'
      }}></div>
      
      {/* Faint radial glow effects */}
      <div className="absolute top-20 left-1/4 w-96 h-96 bg-emerald-500/[0.02] rounded-full blur-3xl"></div>
      <div className="absolute bottom-40 right-1/3 w-80 h-80 bg-blue-500/[0.015] rounded-full blur-3xl"></div>
      
      {/* Content wrapper */}
      <div className="relative z-10 space-y-10">
        {/* Header with Actions */}
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-semibold text-gray-900">Explore Stocks</h1>
            <p className="text-sm text-gray-600 mt-1">Discover trending stocks and market opportunities</p>
          </div>
          <div className="flex gap-3">
            <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:border-emerald-500 hover:text-emerald-600 transition">
              <Filter size={16} />
              Filters
            </button>
            <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:border-emerald-500 hover:text-emerald-600 transition">
              <RefreshCw size={16} />
              Refresh
            </button>
          </div>
        </div>

        {/* Market Summary Cards */}
        <div className="grid grid-cols-4 gap-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-emerald-50/80 backdrop-blur-sm border border-emerald-200 rounded-xl p-4 shadow-sm"
          >
            <div className="flex items-center gap-2 mb-2">
              <TrendingUp size={18} className="text-emerald-600" />
              <span className="text-emerald-700 text-sm font-medium">Top Gainer</span>
            </div>
            <div className="text-xl font-bold text-emerald-600">{marketSummary.topGainer.name}</div>
            <div className="text-sm text-emerald-700 mt-1">+{marketSummary.topGainer.changePercent}%</div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-red-50/80 backdrop-blur-sm border border-red-200 rounded-xl p-4 shadow-sm"
          >
            <div className="flex items-center gap-2 mb-2">
              <TrendingDown size={18} className="text-red-600" />
              <span className="text-red-700 text-sm font-medium">Top Loser</span>
            </div>
            <div className="text-xl font-bold text-red-600">{marketSummary.topLoser.name}</div>
            <div className="text-sm text-red-700 mt-1">{marketSummary.topLoser.changePercent}%</div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-blue-50/80 backdrop-blur-sm border border-blue-200 rounded-xl p-4 shadow-sm"
          >
            <div className="flex items-center gap-2 mb-2">
              <Activity size={18} className="text-blue-600" />
              <span className="text-blue-700 text-sm font-medium">Active Stocks</span>
            </div>
            <div className="text-xl font-bold text-blue-600">{volumeShockers.length}</div>
            <div className="text-sm text-blue-700 mt-1">High Volume</div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-purple-50/80 backdrop-blur-sm border border-purple-200 rounded-xl p-4 shadow-sm"
          >
            <div className="flex items-center gap-2 mb-2">
              <Newspaper size={18} className="text-purple-600" />
              <span className="text-purple-700 text-sm font-medium">In News</span>
            </div>
            <div className="text-xl font-bold text-purple-600">{newsStocks.length}</div>
            <div className="text-sm text-purple-700 mt-1">Stories Today</div>
          </motion.div>
        </div>

        {/* === MOST BOUGHT + INVESTMENTS === */}
        <div className="flex justify-between gap-6">
          {/* Most Bought Stocks */}
          <div className="w-8/12">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-semibold text-gray-900">
                Most bought stocks on TradeX
              </h2>
              <button className="text-sm text-emerald-600 hover:text-emerald-700 font-medium flex items-center gap-1">
                View All <ArrowUpRight size={14} />
              </button>
            </div>
            <div className="grid grid-cols-3 gap-4">
              {mostBought.map((stock, i) => (
                <motion.div
                  key={stock.name}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="cursor-pointer rounded-xl border border-gray-200 bg-white/80 backdrop-blur-sm p-4 hover:border-emerald-400 hover:bg-emerald-50/50 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-emerald-500/10 relative group"
                >
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleWatchlist(stock.name);
                    }}
                    className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <Star
                      size={16}
                      className={`${
                        watchlist.includes(stock.name)
                          ? "text-yellow-500 fill-yellow-500"
                          : "text-gray-400 hover:text-yellow-500"
                      }`}
                    />
                  </button>
                  <div onClick={() => handleNavigate(stock.name)}>
                    <div className="text-gray-900 font-medium mb-1">{stock.name}</div>
                    <div className="text-gray-900 text-lg font-semibold mb-1">
                      ₹{stock.price}
                    </div>
                    <div
                      className={`text-sm font-medium flex items-center gap-1 ${
                        stock.change < 0 ? "text-red-600" : "text-emerald-600"
                      }`}
                    >
                      {stock.change < 0 ? <TrendingDown size={14} /> : <TrendingUp size={14} />}
                      {stock.change} ({stock.changePercent}%)
                    </div>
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
            className="w-4/12 rounded-xl border border-gray-200 bg-white/80 backdrop-blur-sm p-5 shadow-lg"
          >
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-semibold text-gray-900">
                Your investments
              </h2>
              <button className="text-emerald-600 hover:text-emerald-700">
                <Plus size={20} />
              </button>
            </div>
            <div className="mb-4">
              <div className="text-gray-600 text-base mb-1">Current</div>
              <div className="text-3xl font-bold text-gray-900">₹52</div>
            </div>
            <div className="flex flex-col gap-3 text-sm">
              <div className="flex justify-between items-center p-2 bg-gray-50 rounded-lg">
                <span className="text-gray-600">1D returns</span>
                <span className="text-emerald-600 font-medium flex items-center gap-1">
                  <TrendingUp size={14} />
                  ₹0.52 (1.01%)
                </span>
              </div>
              <div className="flex justify-between items-center p-2 bg-gray-50 rounded-lg">
                <span className="text-gray-600">Total returns</span>
                <span className="text-red-600 font-medium flex items-center gap-1">
                  <TrendingDown size={14} />
                  -₹37.44 (41.79%)
                </span>
              </div>
              <div className="flex justify-between items-center p-2 bg-gray-50 rounded-lg">
                <span className="text-gray-600">Invested</span>
                <span className="text-gray-900 font-semibold">₹90</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* === TOP MARKET MOVERS === */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-xl border border-gray-200 bg-white/80 backdrop-blur-sm p-6 shadow-lg"
        >
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-semibold text-gray-900">
              Top market movers
            </h2>
            <button className="text-sm text-emerald-600 hover:text-emerald-700 font-medium flex items-center gap-1">
              View All <ArrowUpRight size={14} />
            </button>
          </div>

          {/* Tabs */}
          <div className="flex gap-3 mb-4">
            {["Gainers", "Losers", "Volume shockers"].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2 rounded-lg font-medium transition-all ${
                  activeTab === tab
                    ? "bg-emerald-500 text-white shadow-sm"
                    : "border border-gray-300 text-gray-600 hover:text-emerald-600 hover:border-emerald-400"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Table */}
          <table className="w-full text-sm">
            <thead className="text-gray-600 border-b border-gray-200">
              <tr>
                <th className="text-left py-3 px-4">Company</th>
                <th className="text-left py-3 px-4">Market price (1D)</th>
                <th className="text-left py-3 px-4">Volume</th>
                <th className="text-left py-3 px-4">Actions</th>
              </tr>
            </thead>
            <tbody>
              {activeData.map((stock, idx) => (
                <motion.tr
                  key={stock.name}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * idx }}
                  className="cursor-pointer border-b border-gray-100 hover:bg-gray-50 transition group"
                >
                  <td className="py-4 px-4" onClick={() => handleNavigate(stock.name)}>
                    <div className="flex items-center gap-3">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                        stock.change >= 0 ? "bg-emerald-100" : "bg-red-100"
                      }`}>
                        {stock.change >= 0 ? (
                          <TrendingUp size={16} className="text-emerald-600" />
                        ) : (
                          <TrendingDown size={16} className="text-red-600" />
                        )}
                      </div>
                      <span className="font-medium text-gray-900">{stock.name}</span>
                    </div>
                  </td>
                  <td className="py-4 px-4 text-gray-800" onClick={() => handleNavigate(stock.name)}>
                    <div className="font-medium">₹{stock.price.toLocaleString()}</div>
                    <span
                      className={`text-xs font-medium ${
                        stock.change < 0 ? "text-red-600" : "text-emerald-600"
                      }`}
                    >
                      {stock.change > 0 ? "+" : ""}
                      {stock.change} ({stock.changePercent}%)
                    </span>
                  </td>
                  <td className="py-4 px-4 text-gray-600" onClick={() => handleNavigate(stock.name)}>{stock.volume}</td>
                  <td className="py-4 px-4">
                    <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button className="px-3 py-1.5 bg-emerald-500 text-white text-xs font-medium rounded-lg hover:bg-emerald-600">
                        BUY
                      </button>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleWatchlist(stock.name);
                        }}
                        className="p-1.5 hover:bg-gray-100 rounded-lg"
                      >
                        <Star
                          size={16}
                          className={`${
                            watchlist.includes(stock.name)
                              ? "text-yellow-500 fill-yellow-500"
                              : "text-gray-400"
                          }`}
                        />
                      </button>
                    </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </motion.div>

        {/* === STOCKS LISTED TODAY === */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-xl border border-gray-200 bg-white/80 backdrop-blur-sm p-6 shadow-lg"
        >
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-semibold text-gray-900">
              Stocks listed today
            </h2>
            <button className="text-sm text-emerald-600 hover:text-emerald-700 font-medium flex items-center gap-1">
              View All <ArrowUpRight size={14} />
            </button>
          </div>
          <div className="grid grid-cols-5 gap-4">
            {newStocks.map((stock, idx) => (
              <motion.div
                key={stock.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.05 * idx }}
                onClick={() => handleNavigate(stock.name)}
                className="cursor-pointer rounded-xl border border-gray-200 bg-white/80 backdrop-blur-sm p-4 text-center hover:border-emerald-400 hover:bg-emerald-50/50 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-emerald-500/10 group relative"
              >
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleWatchlist(stock.name);
                  }}
                  className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <Star
                    size={14}
                    className={`${
                      watchlist.includes(stock.name)
                        ? "text-yellow-500 fill-yellow-500"
                        : "text-gray-400 hover:text-yellow-500"
                    }`}
                  />
                </button>
                <div className="font-medium text-gray-900 mb-1">{stock.name}</div>
                <div className="text-gray-900 font-semibold text-lg mb-1">
                  ₹{stock.price}
                </div>
                <div
                  className={`text-sm font-medium flex items-center justify-center gap-1 ${
                    stock.change < 0 ? "text-red-600" : "text-emerald-600"
                  }`}
                >
                  {stock.change < 0 ? <TrendingDown size={12} /> : <TrendingUp size={12} />}
                  {stock.change > 0 ? "+" : ""}
                  {stock.change} ({stock.changePercent}%)
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* === STOCKS IN NEWS TODAY === */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-xl border border-gray-200 bg-white/80 backdrop-blur-sm p-6 shadow-lg"
        >
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-semibold text-gray-900 flex items-center gap-2">
              <Newspaper size={24} className="text-gray-700" />
              Stocks in news today
            </h2>
            <button className="text-sm text-emerald-600 hover:text-emerald-700 font-medium flex items-center gap-1">
              View All <ArrowUpRight size={14} />
            </button>
          </div>
          <div className="grid grid-cols-2 gap-6">
            {newsStocks.map((news, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.05 * idx }}
                className="cursor-pointer border border-gray-200 rounded-xl p-4 flex gap-4 bg-white/80 backdrop-blur-sm hover:border-emerald-400 hover:bg-emerald-50/50 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-emerald-500/10"
              >
                <img
                  src={news.logo}
                  alt={news.name}
                  className="w-12 h-12 rounded-md bg-gray-50 object-contain"
                />
                <div className="flex-1">
                  <div className="flex justify-between items-center mb-1">
                    <p className="font-semibold text-gray-900">{news.name}</p>
                    <p className={`font-medium text-sm flex items-center gap-1 ${
                      news.changePercent >= 0 ? "text-emerald-600" : "text-red-600"
                    }`}>
                      {news.changePercent >= 0 ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
                      {news.changePercent}%
                    </p>
                  </div>
                  <p className="text-gray-600 text-sm mb-2 line-clamp-2">
                    {news.headline}
                  </p>
                  <div className="flex justify-between items-center">
                    <p className="text-gray-500 text-xs">
                      {news.source} • {news.time}
                    </p>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleWatchlist(news.name);
                      }}
                      className="p-1 hover:bg-gray-100 rounded"
                    >
                      <Star
                        size={14}
                        className={`${
                          watchlist.includes(news.name)
                            ? "text-yellow-500 fill-yellow-500"
                            : "text-gray-400"
                        }`}
                      />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}