'use client';
import React, { useState } from "react";
import { TrendingUp, TrendingDown, DollarSign, Target, Activity, BarChart3, Search, X } from "lucide-react";
import { motion } from "framer-motion";

export default function StocksPositions() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedPosition, setSelectedPosition] = useState(null);

  const positions = [
    {
      name: "Tata Motors Ltd.",
      symbol: "TATAMOTORS",
      qty: 15,
      avgCost: 675.4,
      ltp: 682.9,
      pnl: 112.5,
      pnlPercent: 1.11,
      dayChange: 8.5,
      dayChangePercent: 1.26,
    },
    {
      name: "SBI Ltd.",
      symbol: "SBIN",
      qty: 10,
      avgCost: 755.2,
      ltp: 749.0,
      pnl: -62,
      pnlPercent: -0.82,
      dayChange: -6.2,
      dayChangePercent: -0.82,
    },
    {
      name: "Reliance Industries Ltd.",
      symbol: "RELIANCE",
      qty: 8,
      avgCost: 2420.0,
      ltp: 2465.5,
      pnl: 364,
      pnlPercent: 1.88,
      dayChange: 15.5,
      dayChangePercent: 0.63,
    },
    {
      name: "Infosys Ltd.",
      symbol: "INFY",
      qty: 12,
      avgCost: 1650.0,
      ltp: 1685.3,
      pnl: 423.6,
      pnlPercent: 2.14,
      dayChange: 18.3,
      dayChangePercent: 1.1,
    },
  ];

  const totalPnL = positions.reduce((sum, p) => sum + p.pnl, 0);
  const totalInvested = positions.reduce((sum, p) => sum + (p.avgCost * p.qty), 0);
  const totalCurrent = positions.reduce((sum, p) => sum + (p.ltp * p.qty), 0);
  const totalDayChange = positions.reduce((sum, p) => sum + (p.dayChange * p.qty), 0);

  const filteredPositions = positions.filter(p => 
    p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.symbol.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100 p-8 relative">
      {/* Subtle background effects */}
      <div className="absolute inset-0 opacity-[0.02]" style={{
        backgroundImage: `linear-gradient(rgba(0,0,0,0.03) 1px, transparent 1px),
                          linear-gradient(90deg, rgba(0,0,0,0.03) 1px, transparent 1px)`,
        backgroundSize: '50px 50px'
      }}></div>
      
      <div className="absolute top-20 left-1/3 w-96 h-96 bg-emerald-500/[0.02] rounded-full blur-3xl"></div>

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-2xl font-semibold text-gray-900">Positions</h1>
          <p className="text-sm text-gray-600 mt-1">Monitor your open positions and P&L in real-time</p>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-4 gap-4 mb-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white/80 backdrop-blur-sm border border-gray-200 rounded-xl p-5 shadow-sm"
          >
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 bg-blue-100 rounded-lg">
                <DollarSign size={20} className="text-blue-600" />
              </div>
              <div className="text-gray-600 text-sm">Total Invested</div>
            </div>
            <div className="text-2xl font-bold text-gray-900">₹{totalInvested.toLocaleString()}</div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white/80 backdrop-blur-sm border border-gray-200 rounded-xl p-5 shadow-sm"
          >
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 bg-purple-100 rounded-lg">
                <Target size={20} className="text-purple-600" />
              </div>
              <div className="text-gray-600 text-sm">Current Value</div>
            </div>
            <div className="text-2xl font-bold text-gray-900">₹{totalCurrent.toLocaleString()}</div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className={`backdrop-blur-sm border rounded-xl p-5 shadow-sm ${
              totalPnL >= 0 
                ? "bg-emerald-50/80 border-emerald-200" 
                : "bg-red-50/80 border-red-200"
            }`}
          >
            <div className="flex items-center gap-3 mb-2">
              <div className={`p-2 rounded-lg ${totalPnL >= 0 ? "bg-emerald-100" : "bg-red-100"}`}>
                {totalPnL >= 0 ? (
                  <TrendingUp size={20} className="text-emerald-600" />
                ) : (
                  <TrendingDown size={20} className="text-red-600" />
                )}
              </div>
              <div className={`text-sm ${totalPnL >= 0 ? "text-emerald-700" : "text-red-700"}`}>
                Total P&L
              </div>
            </div>
            <div className={`text-2xl font-bold ${totalPnL >= 0 ? "text-emerald-600" : "text-red-600"}`}>
              {totalPnL >= 0 ? "+" : ""}₹{totalPnL.toFixed(2)}
            </div>
            <div className={`text-xs mt-1 ${totalPnL >= 0 ? "text-emerald-600" : "text-red-600"}`}>
              {((totalPnL / totalInvested) * 100).toFixed(2)}%
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className={`backdrop-blur-sm border rounded-xl p-5 shadow-sm ${
              totalDayChange >= 0 
                ? "bg-emerald-50/80 border-emerald-200" 
                : "bg-red-50/80 border-red-200"
            }`}
          >
            <div className="flex items-center gap-3 mb-2">
              <div className={`p-2 rounded-lg ${totalDayChange >= 0 ? "bg-emerald-100" : "bg-red-100"}`}>
                <Activity size={20} className={totalDayChange >= 0 ? "text-emerald-600" : "text-red-600"} />
              </div>
              <div className={`text-sm ${totalDayChange >= 0 ? "text-emerald-700" : "text-red-700"}`}>
                Today's P&L
              </div>
            </div>
            <div className={`text-2xl font-bold ${totalDayChange >= 0 ? "text-emerald-600" : "text-red-600"}`}>
              {totalDayChange >= 0 ? "+" : ""}₹{totalDayChange.toFixed(2)}
            </div>
          </motion.div>
        </div>

        {/* Search Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-white/80 backdrop-blur-sm border border-gray-200 rounded-xl p-4 mb-6 shadow-sm"
        >
          <div className="relative">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
            <input
              type="text"
              placeholder="Search positions by company or symbol..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-300 rounded-lg text-sm text-gray-900 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                <X size={16} />
              </button>
            )}
          </div>
        </motion.div>

        {/* Positions Table */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-white/80 backdrop-blur-sm rounded-xl shadow-lg border border-gray-200 overflow-hidden"
        >
          <table className="w-full text-sm">
            <thead className="bg-gray-50 text-gray-700 border-b border-gray-200">
              <tr>
                <th className="text-left px-6 py-3 font-semibold">Company</th>
                <th className="text-left px-6 py-3 font-semibold">Qty.</th>
                <th className="text-left px-6 py-3 font-semibold">Avg. Cost</th>
                <th className="text-left px-6 py-3 font-semibold">LTP</th>
                <th className="text-left px-6 py-3 font-semibold">Day Change</th>
                <th className="text-left px-6 py-3 font-semibold">P&L</th>
                <th className="text-left px-6 py-3 font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredPositions.map((p, i) => (
                <motion.tr
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 * i }}
                  className="border-b border-gray-100 hover:bg-gray-50 transition cursor-pointer"
                  onClick={() => setSelectedPosition(p)}
                >
                  <td className="px-6 py-4 flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                      p.pnl >= 0 ? "bg-emerald-100" : "bg-red-100"
                    }`}>
                      {p.pnl >= 0 ? (
                        <TrendingUp size={18} className="text-emerald-600" />
                      ) : (
                        <TrendingDown size={18} className="text-red-600" />
                      )}
                    </div>
                    <div>
                      <div className="font-medium text-gray-900">{p.name}</div>
                      <div className="text-xs text-gray-600">{p.symbol}</div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-gray-900 font-medium">{p.qty}</td>
                  <td className="px-6 py-4 text-gray-900">₹{p.avgCost.toFixed(2)}</td>
                  <td className="px-6 py-4 text-gray-900 font-medium">₹{p.ltp.toFixed(2)}</td>
                  <td className="px-6 py-4">
                    <div className={`font-medium ${p.dayChange >= 0 ? "text-emerald-600" : "text-red-600"}`}>
                      {p.dayChange >= 0 ? "+" : ""}₹{p.dayChange.toFixed(2)}
                    </div>
                    <div className={`text-xs ${p.dayChange >= 0 ? "text-emerald-600" : "text-red-600"}`}>
                      ({p.dayChangePercent >= 0 ? "+" : ""}{p.dayChangePercent}%)
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className={`font-semibold ${p.pnl >= 0 ? "text-emerald-600" : "text-red-600"}`}>
                      {p.pnl >= 0 ? "+" : ""}₹{p.pnl.toFixed(2)}
                    </div>
                    <div className={`text-xs ${p.pnl >= 0 ? "text-emerald-600" : "text-red-600"}`}>
                      ({p.pnlPercent >= 0 ? "+" : ""}{p.pnlPercent}%)
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <button className="px-3 py-1.5 bg-emerald-100 text-emerald-700 rounded-lg text-xs font-medium hover:bg-emerald-200 transition">
                      Exit
                    </button>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>

          {filteredPositions.length === 0 && (
            <div className="text-center text-gray-500 py-16">
              <div className="mb-3">
                <BarChart3 className="mx-auto text-gray-400" size={48} />
              </div>
              <p className="text-lg font-medium text-gray-700">No positions found</p>
              <p className="text-sm text-gray-500 mt-1">
                {searchQuery ? "Try adjusting your search" : "No open positions today"}
              </p>
            </div>
          )}
        </motion.div>
      </div>

      {/* Position Detail Modal */}
      {selectedPosition && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 bg-black/20 backdrop-blur-sm flex items-center justify-center z-50 p-4"
          onClick={() => setSelectedPosition(null)}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-white rounded-2xl shadow-2xl border border-gray-200 p-6 max-w-md w-full"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="text-xl font-semibold text-gray-900">{selectedPosition.name}</h3>
                <p className="text-sm text-gray-600">{selectedPosition.symbol}</p>
              </div>
              <button
                onClick={() => setSelectedPosition(null)}
                className="text-gray-400 hover:text-gray-600"
              >
                <X size={20} />
              </button>
            </div>

            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-gray-50 rounded-lg p-3">
                  <div className="text-xs text-gray-600 mb-1">Quantity</div>
                  <div className="text-lg font-semibold text-gray-900">{selectedPosition.qty}</div>
                </div>
                <div className="bg-gray-50 rounded-lg p-3">
                  <div className="text-xs text-gray-600 mb-1">Avg. Cost</div>
                  <div className="text-lg font-semibold text-gray-900">₹{selectedPosition.avgCost}</div>
                </div>
                <div className="bg-gray-50 rounded-lg p-3">
                  <div className="text-xs text-gray-600 mb-1">Current Price</div>
                  <div className="text-lg font-semibold text-gray-900">₹{selectedPosition.ltp}</div>
                </div>
                <div className={`rounded-lg p-3 ${selectedPosition.pnl >= 0 ? "bg-emerald-50" : "bg-red-50"}`}>
                  <div className={`text-xs mb-1 ${selectedPosition.pnl >= 0 ? "text-emerald-700" : "text-red-700"}`}>
                    Total P&L
                  </div>
                  <div className={`text-lg font-semibold ${selectedPosition.pnl >= 0 ? "text-emerald-600" : "text-red-600"}`}>
                    {selectedPosition.pnl >= 0 ? "+" : ""}₹{selectedPosition.pnl}
                  </div>
                </div>
              </div>

              <div className="flex gap-3 pt-2">
                <button className="flex-1 bg-emerald-500 text-white py-2.5 rounded-lg font-medium hover:bg-emerald-600 transition">
                  Add More
                </button>
                <button className="flex-1 bg-red-500 text-white py-2.5 rounded-lg font-medium hover:bg-red-600 transition">
                  Exit Position
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </div>
  );
}