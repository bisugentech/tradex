"use client";
import React, { useState } from "react";
import { Search, Edit2, Trash2, Check, Plus, TrendingUp, TrendingDown, X, Star, BarChart2, Eye } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function StocksWatchlist() {
  const [watchlistName, setWatchlistName] = useState("My Watchlist");
  const [isEditing, setIsEditing] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedStock, setSelectedStock] = useState(null);
  const [stocks, setStocks] = useState([
    {
      name: "Tata Motors Ltd.",
      symbol: "TATAMOTORS",
      price: 678.95,
      change: -2.15,
      changePercent: -0.32,
      volume: "1,60,69,904",
      high52w: 720,
      low52w: 450,
      performance: 45,
    },
    {
      name: "Infosys Ltd.",
      symbol: "INFY",
      price: 1685.3,
      change: 18.2,
      changePercent: 1.09,
      volume: "11,54,234",
      high52w: 1750,
      low52w: 1400,
      performance: 68,
    },
    {
      name: "Reliance Industries Ltd.",
      symbol: "RELIANCE",
      price: 2465.5,
      change: 15.5,
      changePercent: 0.63,
      volume: "8,22,145",
      high52w: 2850,
      low52w: 2100,
      performance: 52,
    },
  ]);

  const suggestedStocks = [
    { name: "SJVN Ltd.", symbol: "SJVN", sector: "Power" },
    { name: "SBI Gold Fund", symbol: "SBIGOLD", sector: "Mutual Fund" },
    { name: "Tata Communications Ltd.", symbol: "TATACOMM", sector: "Telecom" },
    { name: "HDFC Bank Ltd.", symbol: "HDFCBANK", sector: "Banking" },
    { name: "ITC Ltd.", symbol: "ITC", sector: "FMCG" },
    { name: "Yes Bank Ltd.", symbol: "YESBANK", sector: "Banking" },
    { name: "Wipro Ltd.", symbol: "WIPRO", sector: "IT" },
    { name: "Adani Power Ltd.", symbol: "ADANIPOWER", sector: "Power" },
  ];

  const handleAddStock = (stock) => {
    if (!stocks.find((s) => s.symbol === stock.symbol)) {
      const newStock = {
        name: stock.name,
        symbol: stock.symbol,
        price: 500 + Math.random() * 2000,
        change: (Math.random() - 0.5) * 50,
        changePercent: (Math.random() - 0.5) * 5,
        volume: `${Math.floor(Math.random() * 10_000_000).toLocaleString()}`,
        high52w: 600 + Math.random() * 2000,
        low52w: 400 + Math.random() * 1000,
        performance: Math.floor(Math.random() * 100),
      };
      setStocks([...stocks, newStock]);
      setSearchTerm("");
    }
  };

  const handleRemoveStock = (symbol) => {
    setStocks(stocks.filter((s) => s.symbol !== symbol));
  };

  const filteredSuggestions = suggestedStocks.filter(
    (stock) =>
      (stock.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        stock.symbol.toLowerCase().includes(searchTerm.toLowerCase())) &&
      !stocks.find((s) => s.symbol === stock.symbol)
  );

  const handleDeleteWatchlist = () => {
    if (confirm("Are you sure you want to delete this watchlist?")) {
      setStocks([]);
      setWatchlistName("My Watchlist");
      setIsEditing(false);
    }
  };

  const calculateStats = () => {
    const gainers = stocks.filter(s => s.change > 0).length;
    const losers = stocks.filter(s => s.change < 0).length;
    const avgChange = stocks.reduce((sum, s) => sum + s.changePercent, 0) / stocks.length;
    return { gainers, losers, avgChange: avgChange.toFixed(2) };
  };

  const stats = calculateStats();

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100 p-8 relative">
      {/* Subtle background effects */}
      <div className="absolute inset-0 opacity-[0.02]" style={{
        backgroundImage: `linear-gradient(rgba(0,0,0,0.03) 1px, transparent 1px),
                          linear-gradient(90deg, rgba(0,0,0,0.03) 1px, transparent 1px)`,
        backgroundSize: '50px 50px'
      }}></div>
      
      <div className="absolute top-20 right-1/4 w-96 h-96 bg-purple-500/[0.02] rounded-full blur-3xl"></div>

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Header with Stats */}
        <div className="mb-6">
          <h1 className="text-2xl font-semibold text-gray-900">Watchlist</h1>
          <p className="text-sm text-gray-600 mt-1">Monitor your favorite stocks in real-time</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-4 gap-4 mb-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white/80 backdrop-blur-sm border border-gray-200 rounded-xl p-4 shadow-sm"
          >
            <div className="flex items-center gap-2 mb-2">
              <Eye size={16} className="text-blue-600" />
              <span className="text-gray-600 text-sm">Tracking</span>
            </div>
            <div className="text-2xl font-bold text-gray-900">{stocks.length}</div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-emerald-50/80 backdrop-blur-sm border border-emerald-200 rounded-xl p-4 shadow-sm"
          >
            <div className="flex items-center gap-2 mb-2">
              <TrendingUp size={16} className="text-emerald-600" />
              <span className="text-emerald-700 text-sm">Gainers</span>
            </div>
            <div className="text-2xl font-bold text-emerald-600">{stats.gainers}</div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-red-50/80 backdrop-blur-sm border border-red-200 rounded-xl p-4 shadow-sm"
          >
            <div className="flex items-center gap-2 mb-2">
              <TrendingDown size={16} className="text-red-600" />
              <span className="text-red-700 text-sm">Losers</span>
            </div>
            <div className="text-2xl font-bold text-red-600">{stats.losers}</div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className={`backdrop-blur-sm border rounded-xl p-4 shadow-sm ${
              stats.avgChange >= 0 
                ? "bg-emerald-50/80 border-emerald-200" 
                : "bg-red-50/80 border-red-200"
            }`}
          >
            <div className="flex items-center gap-2 mb-2">
              <BarChart2 size={16} className={stats.avgChange >= 0 ? "text-emerald-600" : "text-red-600"} />
              <span className={`text-sm ${stats.avgChange >= 0 ? "text-emerald-700" : "text-red-700"}`}>
                Avg Change
              </span>
            </div>
            <div className={`text-2xl font-bold ${stats.avgChange >= 0 ? "text-emerald-600" : "text-red-600"}`}>
              {stats.avgChange >= 0 ? "+" : ""}{stats.avgChange}%
            </div>
          </motion.div>
        </div>

        {/* Watchlist Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-white/80 backdrop-blur-sm rounded-xl shadow-lg border border-gray-200 overflow-hidden"
        >
          <div className="p-5 border-b border-gray-200">
            <div className="flex justify-between items-center mb-4">
              <div className="flex items-center gap-4">
                <button className="text-gray-900 font-medium border-b-2 border-emerald-500 pb-1 flex items-center gap-2">
                  <Star size={16} className="text-emerald-500 fill-emerald-500" />
                  {watchlistName}
                </button>
              </div>

              <div className="flex gap-2">
                <button
                  onClick={() => setIsModalOpen(true)}
                  className="flex items-center gap-2 px-4 py-2 bg-emerald-500 hover:bg-emerald-600 text-white rounded-lg text-sm font-medium transition"
                >
                  <Plus size={16} />
                  Add Stocks
                </button>
                <button
                  onClick={() => setIsEditing(!isEditing)}
                  className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium hover:border-emerald-500 hover:text-emerald-600 transition"
                >
                  {isEditing ? <Check size={16} /> : <Edit2 size={16} />}
                  {isEditing ? "Done" : "Edit"}
                </button>
              </div>
            </div>

            {/* Editable Watchlist Name */}
            {isEditing && (
              <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                <input
                  value={watchlistName}
                  onChange={(e) => setWatchlistName(e.target.value)}
                  className="flex-1 border border-gray-300 px-3 py-2 rounded-lg text-sm focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500"
                  placeholder="Watchlist name"
                />
                <button
                  onClick={handleDeleteWatchlist}
                  className="flex items-center gap-2 px-3 py-2 text-red-600 hover:bg-red-50 rounded-lg text-sm font-medium transition"
                >
                  <Trash2 size={16} />
                  Delete
                </button>
              </div>
            )}
          </div>

          {/* Watchlist Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 text-gray-700 border-b border-gray-200">
                <tr>
                  <th className="text-left py-3 px-6 font-semibold">
                    Company ({stocks.length})
                  </th>
                  <th className="text-left py-3 px-6 font-semibold">Price</th>
                  <th className="text-left py-3 px-6 font-semibold">1D Change</th>
                  <th className="text-left py-3 px-6 font-semibold">Volume</th>
                  <th className="text-left py-3 px-6 font-semibold">52W Performance</th>
                  <th className="text-left py-3 px-6 font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody>
                <AnimatePresence>
                  {stocks.map((stock, idx) => (
                    <motion.tr
                      key={stock.symbol}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 20 }}
                      transition={{ delay: 0.05 * idx }}
                      className="hover:bg-gray-50 border-b border-gray-100 group transition cursor-pointer"
                      onClick={() => setSelectedStock(stock)}
                    >
                      <td className="py-4 px-6 flex items-center gap-3">
                        <div className={`w-10 h-10 flex items-center justify-center rounded-full ${
                          stock.change >= 0 ? "bg-emerald-100" : "bg-red-100"
                        }`}>
                          {stock.change >= 0 ? (
                            <TrendingUp size={18} className="text-emerald-600" />
                          ) : (
                            <TrendingDown size={18} className="text-red-600" />
                          )}
                        </div>
                        <div>
                          <div className="font-medium text-gray-900">{stock.name}</div>
                          <div className="text-xs text-gray-600">{stock.symbol}</div>
                        </div>
                      </td>
                      <td className="py-4 px-6">
                        <div className="font-semibold text-gray-900">₹{stock.price.toFixed(2)}</div>
                      </td>
                      <td className="py-4 px-6">
                        <div className={`font-medium ${
                          stock.change < 0 ? "text-red-600" : "text-emerald-600"
                        }`}>
                          {stock.change >= 0 ? "+" : ""}₹{stock.change.toFixed(2)}
                        </div>
                        <div className={`text-xs ${
                          stock.change < 0 ? "text-red-600" : "text-emerald-600"
                        }`}>
                          ({stock.changePercent >= 0 ? "+" : ""}{stock.changePercent.toFixed(2)}%)
                        </div>
                      </td>
                      <td className="py-4 px-6 text-gray-700">{stock.volume}</td>
                      <td className="py-4 px-6">
                        <div className="flex items-center gap-2">
                          <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                            <div 
                              className={`h-2 rounded-full transition-all ${
                                stock.performance > 50 ? "bg-emerald-500" : "bg-amber-500"
                              }`}
                              style={{ width: `${stock.performance}%` }}
                            ></div>
                          </div>
                          <span className="text-xs text-gray-600 w-10">{stock.performance}%</span>
                        </div>
                        <div className="text-xs text-gray-500 mt-1">
                          ₹{stock.low52w} - ₹{stock.high52w}
                        </div>
                      </td>
                      <td className="py-4 px-6" onClick={(e) => e.stopPropagation()}>
                        <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                          <button className="px-3 py-1.5 text-xs bg-emerald-500 text-white rounded-lg hover:bg-emerald-600 font-medium transition">
                            BUY
                          </button>
                          <button className="px-3 py-1.5 text-xs bg-red-500 text-white rounded-lg hover:bg-red-600 font-medium transition">
                            SELL
                          </button>
                          {isEditing && (
                            <button
                              onClick={() => handleRemoveStock(stock.symbol)}
                              className="px-2 py-1.5 text-xs text-red-600 hover:bg-red-50 rounded-lg transition"
                            >
                              <Trash2 size={14} />
                            </button>
                          )}
                        </div>
                      </td>
                    </motion.tr>
                  ))}
                </AnimatePresence>
              </tbody>
            </table>

            {stocks.length === 0 && (
              <div className="text-center text-gray-500 py-16">
                <div className="mb-3">
                  <Star className="mx-auto text-gray-400" size={48} />
                </div>
                <p className="text-lg font-medium text-gray-700">Your watchlist is empty</p>
                <p className="text-sm text-gray-500 mt-1">Add stocks to start tracking them</p>
                <button
                  onClick={() => setIsModalOpen(true)}
                  className="mt-4 px-6 py-2 bg-emerald-500 text-white rounded-lg hover:bg-emerald-600 transition"
                >
                  Add Stocks
                </button>
              </div>
            )}
          </div>
        </motion.div>
      </div>

      {/* Add Stocks Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/20 backdrop-blur-sm flex justify-center items-center z-50 p-4"
            onClick={() => setIsModalOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-2xl shadow-2xl border border-gray-200 w-[480px] max-h-[80vh] overflow-hidden flex flex-col"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex justify-between items-center border-b border-gray-200 px-6 py-4">
                <h3 className="font-semibold text-gray-900 text-lg">Add to {watchlistName}</h3>
                <button
                  onClick={() => setIsModalOpen(false)}
                  className="text-gray-400 hover:text-gray-600 transition"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="p-4 border-b border-gray-200">
                <div className="relative">
                  <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
                  <input
                    type="text"
                    placeholder="Search stocks by name or symbol..."
                    className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-300 rounded-lg text-sm outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
              </div>

              <div className="flex-1 overflow-y-auto px-6 py-4">
                <p className="text-gray-600 text-sm mb-3 font-medium">
                  {searchTerm ? "Search Results" : "Suggested Stocks"}
                </p>
                <div className="space-y-1">
                  {filteredSuggestions.length > 0 ? (
                    filteredSuggestions.map((stock, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.05 * i }}
                        className="flex justify-between items-center p-3 rounded-lg hover:bg-gray-50 cursor-pointer transition group"
                        onClick={() => handleAddStock(stock)}
                      >
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                            <TrendingUp size={18} className="text-blue-600" />
                          </div>
                          <div>
                            <div className="font-medium text-gray-900">{stock.name}</div>
                            <div className="text-xs text-gray-600 flex items-center gap-2">
                              {stock.symbol} • <span className="text-gray-500">{stock.sector}</span>
                            </div>
                          </div>
                        </div>
                        <button className="p-2 text-emerald-600 hover:bg-emerald-50 rounded-lg transition">
                          <Plus size={20} />
                        </button>
                      </motion.div>
                    ))
                  ) : (
                    <div className="text-center py-8 text-gray-500">
                      <Search className="mx-auto mb-2 text-gray-400" size={32} />
                      <p className="text-sm">No stocks found</p>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Stock Detail Modal */}
      <AnimatePresence>
        {selectedStock && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/20 backdrop-blur-sm flex items-center justify-center z-50 p-4"
            onClick={() => setSelectedStock(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-2xl shadow-2xl border border-gray-200 p-6 max-w-md w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-xl font-semibold text-gray-900">{selectedStock.name}</h3>
                  <p className="text-sm text-gray-600">{selectedStock.symbol}</p>
                </div>
                <button
                  onClick={() => setSelectedStock(null)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-gray-50 rounded-lg p-3">
                    <div className="text-xs text-gray-600 mb-1">Current Price</div>
                    <div className="text-xl font-bold text-gray-900">₹{selectedStock.price.toFixed(2)}</div>
                  </div>
                  <div className={`rounded-lg p-3 ${selectedStock.change >= 0 ? "bg-emerald-50" : "bg-red-50"}`}>
                    <div className={`text-xs mb-1 ${selectedStock.change >= 0 ? "text-emerald-700" : "text-red-700"}`}>
                      Day Change
                    </div>
                    <div className={`text-xl font-bold ${selectedStock.change >= 0 ? "text-emerald-600" : "text-red-600"}`}>
                      {selectedStock.change >= 0 ? "+" : ""}₹{selectedStock.change.toFixed(2)}
                    </div>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-3">
                    <div className="text-xs text-gray-600 mb-1">Volume</div>
                    <div className="text-lg font-semibold text-gray-900">{selectedStock.volume}</div>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-3">
                    <div className="text-xs text-gray-600 mb-1">52W Range</div>
                    <div className="text-sm font-semibold text-gray-900">
                      ₹{selectedStock.low52w} - ₹{selectedStock.high52w}
                    </div>
                  </div>
                </div>

                <div className="flex gap-3 pt-2">
                  <button className="flex-1 bg-emerald-500 text-white py-2.5 rounded-lg font-medium hover:bg-emerald-600 transition">
                    Buy
                  </button>
                  <button className="flex-1 bg-red-500 text-white py-2.5 rounded-lg font-medium hover:bg-red-600 transition">
                    Sell
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}