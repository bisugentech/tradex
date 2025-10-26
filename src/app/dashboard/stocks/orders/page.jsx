'use client';
import React, { useState } from "react";
import { CheckCircle, Clock, XCircle, Filter, Download, Search, RefreshCw, TrendingUp, TrendingDown } from "lucide-react";
import { motion } from "framer-motion";

export default function StocksOrders() {
  const [filterStatus, setFilterStatus] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const orders = [
    {
      name: "Tata Motors Ltd.",
      symbol: "TATAMOTORS",
      type: "BUY",
      qty: 10,
      price: 680,
      status: "Executed",
      time: "09:45 AM",
      orderType: "Market",
      exchange: "NSE",
    },
    {
      name: "Infosys Ltd.",
      symbol: "INFY",
      type: "SELL",
      qty: 5,
      price: 1510,
      status: "Pending",
      time: "09:50 AM",
      orderType: "Limit",
      exchange: "NSE",
    },
    {
      name: "ITC Ltd.",
      symbol: "ITC",
      type: "BUY",
      qty: 20,
      price: 475,
      status: "Rejected",
      time: "09:30 AM",
      orderType: "Market",
      exchange: "BSE",
    },
    {
      name: "Reliance Industries Ltd.",
      symbol: "RELIANCE",
      type: "BUY",
      qty: 8,
      price: 2450,
      status: "Executed",
      time: "10:15 AM",
      orderType: "Limit",
      exchange: "NSE",
    },
    {
      name: "HDFC Bank Ltd.",
      symbol: "HDFCBANK",
      type: "SELL",
      qty: 15,
      price: 1625,
      status: "Pending",
      time: "10:30 AM",
      orderType: "Market",
      exchange: "NSE",
    },
  ];

  const getStatusIcon = (status) => {
    switch (status) {
      case "Executed":
        return <CheckCircle className="text-emerald-600" size={16} />;
      case "Pending":
        return <Clock className="text-amber-500" size={16} />;
      case "Rejected":
        return <XCircle className="text-red-500" size={16} />;
      default:
        return null;
    }
  };

  const filteredOrders = orders.filter(order => {
    const matchesStatus = filterStatus === "All" || order.status === filterStatus;
    const matchesSearch = order.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         order.symbol.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  const stats = {
    total: orders.length,
    executed: orders.filter(o => o.status === "Executed").length,
    pending: orders.filter(o => o.status === "Pending").length,
    rejected: orders.filter(o => o.status === "Rejected").length,
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100 p-8 relative">
      {/* Subtle background effects */}
      <div className="absolute inset-0 opacity-[0.02]" style={{
        backgroundImage: `linear-gradient(rgba(0,0,0,0.03) 1px, transparent 1px),
                          linear-gradient(90deg, rgba(0,0,0,0.03) 1px, transparent 1px)`,
        backgroundSize: '50px 50px'
      }}></div>
      
      <div className="absolute top-20 right-1/4 w-96 h-96 bg-blue-500/[0.02] rounded-full blur-3xl"></div>

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-2xl font-semibold text-gray-900">Orders</h1>
            <p className="text-sm text-gray-600 mt-1">Track all your order history and status</p>
          </div>
          <div className="flex gap-3">
            <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:border-emerald-500 hover:text-emerald-600 transition">
              <RefreshCw size={16} />
              Refresh
            </button>
            <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:border-emerald-500 hover:text-emerald-600 transition">
              <Download size={16} />
              Export
            </button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-4 gap-4 mb-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white/80 backdrop-blur-sm border border-gray-200 rounded-xl p-4 shadow-sm"
          >
            <div className="text-gray-600 text-sm mb-1">Total Orders</div>
            <div className="text-2xl font-bold text-gray-900">{stats.total}</div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-emerald-50/80 backdrop-blur-sm border border-emerald-200 rounded-xl p-4 shadow-sm"
          >
            <div className="text-emerald-700 text-sm mb-1 flex items-center gap-1">
              <CheckCircle size={14} /> Executed
            </div>
            <div className="text-2xl font-bold text-emerald-600">{stats.executed}</div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-amber-50/80 backdrop-blur-sm border border-amber-200 rounded-xl p-4 shadow-sm"
          >
            <div className="text-amber-700 text-sm mb-1 flex items-center gap-1">
              <Clock size={14} /> Pending
            </div>
            <div className="text-2xl font-bold text-amber-600">{stats.pending}</div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-red-50/80 backdrop-blur-sm border border-red-200 rounded-xl p-4 shadow-sm"
          >
            <div className="text-red-700 text-sm mb-1 flex items-center gap-1">
              <XCircle size={14} /> Rejected
            </div>
            <div className="text-2xl font-bold text-red-600">{stats.rejected}</div>
          </motion.div>
        </div>

        {/* Filters and Search */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-white/80 backdrop-blur-sm border border-gray-200 rounded-xl p-4 mb-6 shadow-sm"
        >
          <div className="flex gap-4 items-center">
            {/* Search */}
            <div className="flex-1 relative">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
              <input
                type="text"
                placeholder="Search by company or symbol..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-300 rounded-lg text-sm text-gray-900 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500"
              />
            </div>

            {/* Status Filter */}
            <div className="flex gap-2">
              {["All", "Executed", "Pending", "Rejected"].map((status) => (
                <button
                  key={status}
                  onClick={() => setFilterStatus(status)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
                    filterStatus === status
                      ? "bg-emerald-500 text-white"
                      : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                  }`}
                >
                  {status}
                </button>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Orders Table */}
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
                <th className="text-left px-6 py-3 font-semibold">Order Type</th>
                <th className="text-left px-6 py-3 font-semibold">Qty.</th>
                <th className="text-left px-6 py-3 font-semibold">Price</th>
                <th className="text-left px-6 py-3 font-semibold">Type</th>
                <th className="text-left px-6 py-3 font-semibold">Status</th>
                <th className="text-left px-6 py-3 font-semibold">Time</th>
              </tr>
            </thead>
            <tbody>
              {filteredOrders.map((order, i) => (
                <motion.tr
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 * i }}
                  className="border-b border-gray-100 hover:bg-gray-50 transition"
                >
                  <td className="px-6 py-4">
                    <div className="font-medium text-gray-900">{order.name}</div>
                    <div className="text-xs text-gray-600 flex items-center gap-1 mt-0.5">
                      {order.symbol} • {order.exchange}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div
                      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium ${
                        order.type === "BUY"
                          ? "bg-emerald-100 text-emerald-700"
                          : "bg-red-100 text-red-700"
                      }`}
                    >
                      {order.type === "BUY" ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
                      {order.type}
                    </div>
                  </td>
                  <td className="px-6 py-4 text-gray-900 font-medium">{order.qty}</td>
                  <td className="px-6 py-4 text-gray-900 font-medium">₹{order.price.toLocaleString()}</td>
                  <td className="px-6 py-4">
                    <span className="text-xs px-2 py-1 bg-gray-100 text-gray-700 rounded">
                      {order.orderType}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      {getStatusIcon(order.status)}
                      <span
                        className={`font-medium text-sm ${
                          order.status === "Executed"
                            ? "text-emerald-600"
                            : order.status === "Pending"
                            ? "text-amber-600"
                            : "text-red-500"
                        }`}
                      >
                        {order.status}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-gray-600">{order.time}</td>
                </motion.tr>
              ))}
            </tbody>
          </table>

          {filteredOrders.length === 0 && (
            <div className="text-center text-gray-500 py-16">
              <div className="mb-3">
                <Search className="mx-auto text-gray-400" size={48} />
              </div>
              <p className="text-lg font-medium text-gray-700">No orders found</p>
              <p className="text-sm text-gray-500 mt-1">
                {searchQuery ? "Try adjusting your search" : "You have no orders today"}
              </p>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}