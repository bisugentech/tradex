"use client";
import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, ArrowDownRight } from "lucide-react";

const Holdings = () => {
  const [selectedStock, setSelectedStock] = useState(null);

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
  ];

  const totalInvested = holdings.reduce((sum, h) => sum + h.invested, 0);
  const currentValue = holdings.reduce((sum, h) => sum + h.currentValue, 0);
  const totalReturns = currentValue - totalInvested;
  const totalReturnPercent = (totalReturns / totalInvested) * 100;

  return (
    <div className="flex flex-col md:flex-row gap-6 p-8 bg-[#0d0f10] min-h-screen text-gray-200">
      {/* --- LEFT SECTION --- */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="flex-1"
      >
        <h2 className="text-xl font-semibold mb-5 text-gray-100">
          Holdings ({holdings.length})
        </h2>

        {/* --- SUMMARY CARD --- */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="rounded-xl border border-gray-800 bg-[#111315] p-5 shadow-sm mb-6"
        >
          <div className="flex justify-between items-center">
            <div>
              <div className="text-gray-400 text-sm">Current value</div>
              <div className="text-3xl font-bold text-gray-100">
                ₹{currentValue.toFixed(0)}
              </div>
            </div>
            <button className="text-sm border border-gray-700 rounded-lg px-3 py-1.5 text-gray-300 hover:border-emerald-500 hover:text-emerald-400 transition-all">
              Analyse
            </button>
          </div>

          <div className="mt-5 grid grid-cols-3 text-sm">
            <div>
              <div className="text-gray-500 mb-1">Invested value</div>
              <div className="text-gray-100 font-medium">
                ₹{totalInvested.toFixed(0)}
              </div>
            </div>
            <div>
              <div className="text-gray-500 mb-1">1D returns</div>
              <div className="text-emerald-400 font-medium flex items-center gap-1">
                +₹0.52 (1.01%)
              </div>
            </div>
            <div>
              <div className="text-gray-500 mb-1">Total returns</div>
              <div
                className={`font-medium ${
                  totalReturns < 0 ? "text-red-400" : "text-emerald-400"
                }`}
              >
                {totalReturns < 0 ? "-" : "+"}₹{Math.abs(totalReturns).toFixed(2)} (
                {Math.abs(totalReturnPercent).toFixed(2)}%)
              </div>
            </div>
          </div>
        </motion.div>

        {/* --- HOLDINGS TABLE --- */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="rounded-xl border border-gray-800 bg-[#111315] overflow-hidden shadow-sm"
        >
          <div className="grid grid-cols-4 text-xs font-semibold bg-[#141618] px-4 py-3 text-gray-400">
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
                className="grid grid-cols-4 items-center px-4 py-3 border-t border-gray-800 text-sm cursor-pointer hover:bg-[#1a1c1f] transition-all"
              >
                <div>
                  <div className="font-medium text-gray-100">
                    {stock.company}
                  </div>
                  <div className="text-xs text-gray-500">
                    {stock.shares} shares • ₹{stock.avgPrice.toFixed(2)}
                  </div>
                </div>

                <div className="text-right">
                  ₹{stock.marketPrice.toFixed(2)}
                  <div
                    className={`text-xs ${
                      profit ? "text-emerald-400" : "text-red-400"
                    }`}
                  >
                    {profit ? "+" : ""}
                    {stock.dayChange.toFixed(2)} ({stock.dayChangePercent}%)
                  </div>
                </div>

                <div
                  className={`text-right font-medium ${
                    profit ? "text-emerald-400" : "text-red-400"
                  }`}
                >
                  {profit ? "+" : ""}
                  ₹{stockReturns.toFixed(2)} ({Math.abs(stockReturnPercent).toFixed(2)}%)
                </div>

                <div className="text-right">
                  ₹{stock.currentValue.toFixed(2)}
                  <div className="text-xs text-gray-500">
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
        className="w-full md:w-[360px] rounded-xl border border-gray-800 bg-[#111315] p-5 h-fit shadow-sm"
      >
        {selectedStock ? (
          <>
            <div className="flex justify-between items-center mb-5">
              <div>
                <div className="font-semibold text-gray-100">
                  {selectedStock.company}
                </div>
                <div className="text-xs text-gray-500">
                  NSE ₹{selectedStock.marketPrice} (+{selectedStock.dayChangePercent}%)
                </div>
              </div>
              <button
                onClick={() => setSelectedStock(null)}
                className="text-gray-500 hover:text-gray-300"
              >
                ✕
              </button>
            </div>

            <div className="flex gap-3 mb-5">
              <button className="px-4 py-1.5 rounded-lg bg-emerald-500 text-black font-medium hover:bg-emerald-400 transition">
                BUY
              </button>
              <button className="px-4 py-1.5 rounded-lg border border-gray-700 text-gray-300 font-medium hover:border-emerald-500 transition">
                SELL
              </button>
            </div>

            <div className="flex gap-2 mb-4 text-xs">
              <span className="bg-[#141618] border border-gray-700 px-2 py-1 rounded">
                Delivery
              </span>
              <span className="bg-[#141618] border border-gray-700 px-2 py-1 rounded">
                Intraday
              </span>
              <span className="bg-[#141618] border border-gray-700 px-2 py-1 rounded">
                MTF 2.78x
              </span>
            </div>

            <div className="space-y-4">
              <div>
                <label className="text-xs text-gray-500">Qty NSE</label>
                <input
                  type="number"
                  className="w-full bg-[#0d0f10] border border-gray-700 rounded px-3 py-2 mt-1 text-sm text-gray-200 focus:outline-none focus:border-emerald-500"
                  placeholder="0"
                />
              </div>

              <div>
                <label className="text-xs text-gray-500">Price</label>
                <div className="flex gap-2 mt-1">
                  <input
                    type="text"
                    className="flex-1 bg-[#0d0f10] border border-gray-700 rounded px-3 py-2 text-sm text-gray-400"
                    placeholder="At market"
                    disabled
                  />
                  <button className="px-3 py-2 border border-gray-700 rounded text-sm text-gray-300 hover:border-emerald-500 transition">
                    At market
                  </button>
                </div>
              </div>

              <div className="bg-yellow-950 border border-yellow-800 text-yellow-300 text-xs px-3 py-2 rounded">
                Market order might be subject to price fluctuation
              </div>

              <div className="text-xs text-gray-500 border-t border-gray-800 pt-2">
                Balance: ₹0 <span className="float-right">Approx req: ₹0</span>
              </div>

              <button className="w-full mt-3 bg-emerald-500 hover:bg-emerald-400 text-black py-2 rounded-lg font-medium transition">
                Buy
              </button>
            </div>
          </>
        ) : (
          <div className="flex flex-col items-center justify-center h-full text-sm text-gray-500">
            <div className="bg-emerald-500/10 border border-emerald-500 w-12 h-12 flex items-center justify-center rounded-full mb-3">
              <span className="text-emerald-400 text-xl">+</span>
            </div>
            Select a stock to get started
          </div>
        )}
      </motion.div>
    </div>
  );
};

export default Holdings;
