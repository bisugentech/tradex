"use client";
import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, ArrowDownRight, TrendingUp, TrendingDown, PieChart, Download, Filter } from "lucide-react";

const Holdings = () => {
  const [selectedStock, setSelectedStock] = useState(null);
  const [orderType, setOrderType] = useState("BUY");
  const [deliveryType, setDeliveryType] = useState("Delivery");

  const holdings = [
    {
      company: "Orient Green Power",
      shares: 4,
      avgPrice: 22.4,
      marketPrice: 13.04,
      dayChange: 0.13,
      dayChangePercent: 1.01,
      invested: 89.6,
      currentValue: 52.16,
    },
    {
      company: "Tata Motors",
      shares: 10,
      avgPrice: 880.0,
      marketPrice: 920.5,
      dayChange: 12.3,
      dayChangePercent: 1.35,
      invested: 8800,
      currentValue: 9205,
    },
    {
      company: "Infosys",
      shares: 5,
      avgPrice: 1650.0,
      marketPrice: 1685.3,
      dayChange: 18.2,
      dayChangePercent: 1.09,
      invested: 8250,
      currentValue: 8426.5,
    },
  ];

  const totalInvested = holdings.reduce((sum, h) => sum + h.invested, 0);
  const currentValue = holdings.reduce((sum, h) => sum + h.currentValue, 0);
  const totalReturns = currentValue - totalInvested;
  const totalReturnPercent = (totalReturns / totalInvested) * 100;

  // Calculate portfolio allocation
  const portfolioAllocation = holdings.map(h => ({
    company: h.company,
    percentage: ((h.currentValue / currentValue) * 100).toFixed(1)
  }));

  return (
    <div className="flex flex-col md:flex-row gap-6 p-8 bg-gradient-to-br from-gray-50 via-white to-gray-100 min-h-screen text-gray-800 relative">
      {/* Subtle background effects */}
      <div className="absolute inset-0 opacity-[0.02]" style={{
        backgroundImage: `linear-gradient(rgba(0,0,0,0.03) 1px, transparent 1px),
                          linear-gradient(90deg, rgba(0,0,0,0.03) 1px, transparent 1px)`,
        backgroundSize: '50px 50px'
      }}></div>
      
      <div className="absolute top-20 left-1/4 w-96 h-96 bg-emerald-500/[0.02] rounded-full blur-3xl"></div>

      <div className="relative z-10 flex flex-col md:flex-row gap-6 w-full">
        {/* --- LEFT SECTION --- */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="flex-1"
        >
          <div className="flex justify-between items-center mb-5">
            <h2 className="text-xl font-semibold text-gray-900">
              Holdings ({holdings.length})
            </h2>
            <div className="flex gap-2">
              <button className="p-2 hover:bg-gray-100 rounded-lg transition">
                <Filter size={18} className="text-gray-600" />
              </button>
              <button className="p-2 hover:bg-gray-100 rounded-lg transition">
                <Download size={18} className="text-gray-600" />
              </button>
            </div>
          </div>

          {/* --- SUMMARY CARD --- */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="rounded-xl border border-gray-200 bg-white/80 backdrop-blur-sm p-5 shadow-lg mb-6"
          >
            <div className="flex justify-between items-center">
              <div>
                <div className="text-gray-600 text-sm">Current value</div>
                <div className="text-3xl font-bold text-gray-900">
                  ₹{currentValue.toFixed(0)}
                </div>
              </div>
              <button className="text-sm border border-gray-300 rounded-lg px-3 py-1.5 text-gray-700 hover:border-emerald-500 hover:text-emerald-600 transition-all flex items-center gap-1">
                <PieChart size={14} />
                Analyse
              </button>
            </div>

            <div className="mt-5 grid grid-cols-3 text-sm gap-4">
              <div>
                <div className="text-gray-600 mb-1">Invested value</div>
                <div className="text-gray-900 font-medium">
                  ₹{totalInvested.toFixed(0)}
                </div>
              </div>
              <div>
                <div className="text-gray-600 mb-1">1D returns</div>
                <div className="text-emerald-600 font-medium flex items-center gap-1">
                  <TrendingUp size={14} />
                  +₹883.52 (5.01%)
                </div>
              </div>
              <div>
                <div className="text-gray-600 mb-1">Total returns</div>
                <div
                  className={`font-medium flex items-center gap-1 ${
                    totalReturns < 0 ? "text-red-600" : "text-emerald-600"
                  }`}
                >
                  {totalReturns < 0 ? <TrendingDown size={14} /> : <TrendingUp size={14} />}
                  {totalReturns < 0 ? "-" : "+"}₹{Math.abs(totalReturns).toFixed(2)} (
                  {Math.abs(totalReturnPercent).toFixed(2)}%)
                </div>
              </div>
            </div>
          </motion.div>

          {/* --- PORTFOLIO ALLOCATION --- */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="rounded-xl border border-gray-200 bg-white/80 backdrop-blur-sm p-5 shadow-lg mb-6"
          >
            <h3 className="text-sm font-semibold text-gray-900 mb-3">Portfolio Allocation</h3>
            <div className="space-y-2">
              {portfolioAllocation.map((item, idx) => (
                <div key={idx} className="flex items-center gap-3">
                  <div className="flex-1">
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-gray-700">{item.company}</span>
                      <span className="text-gray-600 font-medium">{item.percentage}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
                      <div 
                        className="bg-gradient-to-r from-emerald-400 to-emerald-600 h-full rounded-full transition-all duration-500"
                        style={{ width: `${item.percentage}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* --- HOLDINGS TABLE --- */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="rounded-xl border border-gray-200 bg-white/80 backdrop-blur-sm overflow-hidden shadow-lg"
          >
            <div className="grid grid-cols-4 text-xs font-semibold bg-gray-50 px-4 py-3 text-gray-700">
              <div>Company</div>
              <div className="text-right">Market (1D%)</div>
              <div className="text-right">Returns (%)</div>
              <div className="text-right">Current (Invested)</div>
            </div>

            {holdings.map((stock, idx) => {
              const stockReturns = stock.currentValue - stock.invested;
              const stockReturnPercent = (stockReturns / stock.invested) * 100;
              const profit = stockReturns >= 0;

              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 * idx }}
                  onClick={() => setSelectedStock(stock)}
                  className="grid grid-cols-4 items-center px-4 py-3 border-t border-gray-100 text-sm cursor-pointer hover:bg-gray-50 transition-all"
                >
                  <div>
                    <div className="font-medium text-gray-900">
                      {stock.company}
                    </div>
                    <div className="text-xs text-gray-600">
                      {stock.shares} shares • ₹{stock.avgPrice.toFixed(2)}
                    </div>
                  </div>

                  <div className="text-right">
                    <div className="text-gray-900">₹{stock.marketPrice.toFixed(2)}</div>
                    <div
                      className={`text-xs flex items-center justify-end gap-1 ${
                        profit ? "text-emerald-600" : "text-red-600"
                      }`}
                    >
                      {profit ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}
                      {profit ? "+" : ""}
                      {stock.dayChange.toFixed(2)} ({stock.dayChangePercent}%)
                    </div>
                  </div>

                  <div
                    className={`text-right font-medium ${
                      profit ? "text-emerald-600" : "text-red-600"
                    }`}
                  >
                    {profit ? "+" : ""}
                    ₹{stockReturns.toFixed(2)} 
                    <div className="text-xs">({Math.abs(stockReturnPercent).toFixed(2)}%)</div>
                  </div>

                  <div className="text-right">
                    <div className="text-gray-900">₹{stock.currentValue.toFixed(2)}</div>
                    <div className="text-xs text-gray-600">
                      ₹{stock.invested.toFixed(2)}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </motion.div>

        {/* --- RIGHT BUY/SELL PANEL --- */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3 }}
          className="w-full md:w-[360px] rounded-xl border border-gray-200 bg-white/80 backdrop-blur-sm p-5 h-fit shadow-lg"
        >
          {selectedStock ? (
            <>
              <div className="flex justify-between items-center mb-5">
                <div>
                  <div className="font-semibold text-gray-900">
                    {selectedStock.company}
                  </div>
                  <div className="text-xs text-gray-600">
                    NSE ₹{selectedStock.marketPrice} (+{selectedStock.dayChangePercent}%)
                  </div>
                </div>
                <button
                  onClick={() => setSelectedStock(null)}
                  className="text-gray-500 hover:text-gray-900 text-xl"
                >
                  ✕
                </button>
              </div>

              <div className="flex gap-3 mb-5">
                <button 
                  onClick={() => setOrderType("BUY")}
                  className={`flex-1 px-4 py-2 rounded-lg font-medium transition ${
                    orderType === "BUY" 
                      ? "bg-emerald-500 text-white" 
                      : "border border-gray-300 text-gray-700 hover:border-emerald-500"
                  }`}
                >
                  BUY
                </button>
                <button 
                  onClick={() => setOrderType("SELL")}
                  className={`flex-1 px-4 py-2 rounded-lg font-medium transition ${
                    orderType === "SELL" 
                      ? "bg-red-500 text-white" 
                      : "border border-gray-300 text-gray-700 hover:border-red-500"
                  }`}
                >
                  SELL
                </button>
              </div>

              <div className="flex gap-2 mb-4 text-xs">
                {["Delivery", "Intraday", "MTF 2.78x"].map((type) => (
                  <button
                    key={type}
                    onClick={() => setDeliveryType(type)}
                    className={`px-3 py-1.5 rounded-lg transition ${
                      deliveryType === type
                        ? "bg-emerald-100 border border-emerald-500 text-emerald-700"
                        : "bg-gray-100 border border-gray-300 text-gray-700 hover:border-emerald-400"
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>

              <div className="space-y-4">
                <div>
                  <label className="text-xs text-gray-600 font-medium">Qty NSE</label>
                  <input
                    type="number"
                    className="w-full bg-gray-50 border border-gray-300 rounded-lg px-3 py-2 mt-1 text-sm text-gray-900 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500"
                    placeholder="0"
                  />
                </div>

                <div>
                  <label className="text-xs text-gray-600 font-medium">Price</label>
                  <div className="flex gap-2 mt-1">
                    <input
                      type="text"
                      className="flex-1 bg-gray-50 border border-gray-300 rounded-lg px-3 py-2 text-sm text-gray-500"
                      placeholder="At market"
                      disabled
                    />
                    <button className="px-3 py-2 border border-gray-300 rounded-lg text-sm text-gray-700 hover:border-emerald-500 hover:text-emerald-600 transition">
                      Market
                    </button>
                  </div>
                </div>

                <div className="bg-amber-50 border border-amber-300 text-amber-800 text-xs px-3 py-2 rounded-lg">
                  ⚠️ Market order might be subject to price fluctuation
                </div>

                <div className="text-xs text-gray-600 border-t border-gray-200 pt-3 flex justify-between">
                  <span>Balance: <span className="font-medium text-gray-900">₹0</span></span>
                  <span>Approx req: <span className="font-medium text-gray-900">₹0</span></span>
                </div>

                <button className={`w-full mt-3 py-2.5 rounded-lg font-medium transition ${
                  orderType === "BUY"
                    ? "bg-emerald-500 hover:bg-emerald-600 text-white"
                    : "bg-red-500 hover:bg-red-600 text-white"
                }`}>
                  {orderType === "BUY" ? "Buy" : "Sell"}
                </button>
              </div>
            </>
          ) : (
            <div className="flex flex-col items-center justify-center h-64 text-sm text-gray-600">
              <div className="bg-emerald-50 border-2 border-emerald-500 w-14 h-14 flex items-center justify-center rounded-full mb-3">
                <span className="text-emerald-600 text-2xl font-light">+</span>
              </div>
              <p className="font-medium">Select a stock to get started</p>
              <p className="text-xs text-gray-500 mt-1">Click on any holding to trade</p>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
};

export default Holdings;