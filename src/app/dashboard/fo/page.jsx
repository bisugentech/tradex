'use client';

import React, { useState, useMemo } from "react";
import { ChevronUp, ChevronDown, TrendingUp, TrendingDown, Search, Filter, X } from "lucide-react";

// Enhanced Sample Data
const sampleData = [
  {
    symbol: "NIFTY 50",
    type: "FUT",
    expiry: "31 Oct",
    quantity: 25,
    avgPrice: 19850,
    ltp: 19950,
    pnl: +2500,
    pnlPercent: 0.5,
    strikePrice: null,
  },
  {
    symbol: "BANKNIFTY",
    type: "CE",
    expiry: "31 Oct",
    quantity: 15,
    avgPrice: 45000,
    ltp: 44500,
    pnl: -7500,
    pnlPercent: -1.11,
    strikePrice: 45000,
  },
  {
    symbol: "NIFTY 50",
    type: "PE",
    expiry: "7 Nov",
    quantity: 50,
    avgPrice: 19800,
    ltp: 20100,
    pnl: +15000,
    pnlPercent: 1.52,
    strikePrice: 19800,
  },
  {
    symbol: "RELIANCE",
    type: "FUT",
    expiry: "31 Oct",
    quantity: 10,
    avgPrice: 2450,
    ltp: 2480,
    pnl: +300,
    pnlPercent: 1.22,
    strikePrice: null,
  },
  {
    symbol: "BANKNIFTY",
    type: "PE",
    expiry: "7 Nov",
    quantity: 20,
    avgPrice: 44800,
    ltp: 45200,
    pnl: +8000,
    pnlPercent: 0.89,
    strikePrice: 44800,
  },
];

const FOExplore = () => {
  const [activeTab, setActiveTab] = useState("ALL");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("symbol"); // symbol, pnl, ltp
  const [showFilters, setShowFilters] = useState(false);

  // Calculate totals
  const totals = useMemo(() => {
    const totalPnL = sampleData.reduce((sum, item) => sum + item.pnl, 0);
    const profitable = sampleData.filter(item => item.pnl > 0).length;
    const losing = sampleData.filter(item => item.pnl < 0).length;
    
    return { totalPnL, profitable, losing, total: sampleData.length };
  }, []);

  // Filter and sort data
  const filteredData = useMemo(() => {
    let data = sampleData.filter(item => {
      const matchesTab = activeTab === "ALL" ? true : item.type === activeTab;
      const matchesSearch = item.symbol.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesTab && matchesSearch;
    });

    // Sort
    data.sort((a, b) => {
      if (sortBy === "pnl") return b.pnl - a.pnl;
      if (sortBy === "ltp") return b.ltp - a.ltp;
      return a.symbol.localeCompare(b.symbol);
    });

    return data;
  }, [activeTab, searchQuery, sortBy]);

  const isProfitable = totals.totalPnL > 0;

  return (
    <div className="min-h-screen w-full px-6 py-8 relative overflow-hidden bg-gradient-to-br from-slate-50 via-white to-gray-50">
      {/* Subtle grid pattern */}
      <div className="absolute inset-0 opacity-[0.03] bg-[radial-gradient(circle_at_1px_1px,#000_0.5px,transparent_0)] bg-[length:24px_24px]" />

      <div className="relative max-w-6xl mx-auto space-y-6">
        {/* Header with Summary */}
        <div className="space-y-4">
          <div className="flex items-start justify-between">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 tracking-tight">
                F&O Explorer
              </h2>
              <p className="text-gray-500 text-sm mt-1">
                Track your Futures & Options positions
              </p>
            </div>

            {/* Total P&L Badge */}
            <div className={`px-4 py-2 rounded-xl ${
              isProfitable 
                ? 'bg-emerald-50 border border-emerald-200' 
                : 'bg-rose-50 border border-rose-200'
            }`}>
              <p className="text-xs text-gray-600 mb-1">Total P&L</p>
              <p className={`text-xl font-bold flex items-center gap-1 ${
                isProfitable ? 'text-emerald-600' : 'text-rose-600'
              }`}>
                {isProfitable ? <TrendingUp size={18} /> : <TrendingDown size={18} />}
                ₹{Math.abs(totals.totalPnL).toLocaleString()}
              </p>
            </div>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-3 gap-4">
            <div className="bg-white/70 backdrop-blur-sm border border-gray-200 rounded-xl p-4">
              <p className="text-gray-500 text-xs mb-1">Total Positions</p>
              <p className="text-2xl font-bold text-gray-900">{totals.total}</p>
            </div>
            <div className="bg-white/70 backdrop-blur-sm border border-emerald-200 rounded-xl p-4">
              <p className="text-gray-500 text-xs mb-1">Profitable</p>
              <p className="text-2xl font-bold text-emerald-600">{totals.profitable}</p>
            </div>
            <div className="bg-white/70 backdrop-blur-sm border border-rose-200 rounded-xl p-4">
              <p className="text-gray-500 text-xs mb-1">Losing</p>
              <p className="text-2xl font-bold text-rose-600">{totals.losing}</p>
            </div>
          </div>
        </div>

        {/* Search and Filters */}
        <div className="flex gap-3">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input
              type="text"
              placeholder="Search by symbol..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white/70 backdrop-blur-sm"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                <X size={18} />
              </button>
            )}
          </div>
          
          <button
            onClick={() => setShowFilters(!showFilters)}
            className={`px-4 py-2.5 rounded-xl border transition flex items-center gap-2 ${
              showFilters 
                ? 'bg-blue-50 border-blue-300 text-blue-700' 
                : 'bg-white/70 border-gray-200 text-gray-700 hover:bg-gray-50'
            }`}
          >
            <Filter size={18} />
            Sort
          </button>
        </div>

        {/* Sort Options */}
        {showFilters && (
          <div className="bg-white/70 backdrop-blur-sm border border-gray-200 rounded-xl p-4">
            <p className="text-sm font-medium text-gray-700 mb-3">Sort by:</p>
            <div className="flex gap-2">
              {[
                { value: "symbol", label: "Symbol" },
                { value: "pnl", label: "P&L" },
                { value: "ltp", label: "LTP" },
              ].map((option) => (
                <button
                  key={option.value}
                  onClick={() => setSortBy(option.value)}
                  className={`px-4 py-2 text-sm font-medium transition rounded-lg ${
                    sortBy === option.value
                      ? "bg-blue-100 text-blue-700 border border-blue-300"
                      : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                  }`}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Tabs */}
        <div className="flex gap-2 overflow-x-auto pb-2">
          {["ALL", "FUT", "CE", "PE"].map((tab) => {
            const count = tab === "ALL" 
              ? sampleData.length 
              : sampleData.filter(item => item.type === tab).length;
            
            return (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-5 py-2.5 text-sm font-medium transition rounded-xl whitespace-nowrap flex items-center gap-2 ${
                  activeTab === tab
                    ? "bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-lg shadow-blue-200"
                    : "bg-white/70 text-gray-600 border border-gray-200 hover:bg-gray-50"
                }`}
              >
                {tab}
                <span className={`text-xs px-2 py-0.5 rounded-full ${
                  activeTab === tab
                    ? "bg-white/20"
                    : "bg-gray-200"
                }`}>
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Position Cards */}
        <div className="space-y-3">
          {filteredData.length === 0 ? (
            <div className="text-center py-12 bg-white/50 rounded-xl border border-gray-200">
              <p className="text-gray-500">No positions found</p>
            </div>
          ) : (
            filteredData.map((item, index) => {
              const isProfit = item.pnl > 0;
              const investedValue = item.avgPrice * item.quantity;

              return (
                <div
                  key={index}
                  className="bg-white/80 backdrop-blur-sm border border-gray-200 rounded-xl p-5 hover:shadow-lg hover:border-gray-300 transition-all group"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-semibold text-gray-900 text-base">
                          {item.symbol}
                        </h3>
                        <span className={`px-2.5 py-1 text-xs rounded-lg font-medium ${
                          item.type === 'FUT' 
                            ? 'bg-blue-100 text-blue-700'
                            : item.type === 'CE'
                            ? 'bg-emerald-100 text-emerald-700'
                            : 'bg-rose-100 text-rose-700'
                        }`}>
                          {item.type}
                        </span>
                      </div>
                      <div className="flex items-center gap-3 text-xs text-gray-500">
                        <span>Exp: {item.expiry}</span>
                        {item.strikePrice && (
                          <>
                            <span className="text-gray-300">•</span>
                            <span>Strike: ₹{item.strikePrice.toLocaleString()}</span>
                          </>
                        )}
                      </div>
                    </div>

                    {/* P&L Display */}
                    <div className="text-right">
                      <p className={`text-lg font-bold flex items-center justify-end gap-1 ${
                        isProfit ? "text-emerald-600" : "text-rose-600"
                      }`}>
                        {isProfit ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                        ₹{Math.abs(item.pnl).toLocaleString()}
                      </p>
                      <p className={`text-xs font-medium ${
                        isProfit ? "text-emerald-600" : "text-rose-600"
                      }`}>
                        {isProfit ? '+' : ''}{item.pnlPercent.toFixed(2)}%
                      </p>
                    </div>
                  </div>

                  {/* Stats Grid */}
                  <div className="grid grid-cols-4 gap-4 pt-4 border-t border-gray-100">
                    <div>
                      <p className="text-xs text-gray-500 mb-1">Quantity</p>
                      <p className="text-sm font-semibold text-gray-900">{item.quantity}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 mb-1">Avg Price</p>
                      <p className="text-sm font-semibold text-gray-900">₹{item.avgPrice.toLocaleString()}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 mb-1">LTP</p>
                      <p className="text-sm font-semibold text-gray-900">₹{item.ltp.toLocaleString()}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 mb-1">Invested</p>
                      <p className="text-sm font-semibold text-gray-900">₹{investedValue.toLocaleString()}</p>
                    </div>
                  </div>

                  {/* Progress Bar */}
                  <div className="mt-4">
                    <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                      <div
                        className={`h-full transition-all ${
                          isProfit 
                            ? 'bg-gradient-to-r from-emerald-400 to-emerald-600' 
                            : 'bg-gradient-to-r from-rose-400 to-rose-600'
                        }`}
                        style={{ width: `${Math.min(Math.abs(item.pnlPercent) * 20, 100)}%` }}
                      />
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};

export default FOExplore;