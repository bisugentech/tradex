"use client";
import React, { useState } from "react";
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
    <div className="flex flex-col md:flex-row gap-4 p-6 bg-gray-50 min-h-screen">
      {/* Left Section */}
      <div className="flex-1">
        <h2 className="text-lg font-semibold mb-3">Holdings (1)</h2>

        {/* Summary */}
        <div className="bg-white shadow-sm border rounded-lg p-4 mb-4">
          <div className="flex justify-between items-center">
            <div>
              <div className="text-sm text-gray-600">Current value</div>
              <div className="text-2xl font-semibold">₹{currentValue.toFixed(0)}</div>
            </div>
            <div>
              <button className="text-gray-500 text-sm border rounded px-3 py-1">
                Analyse
              </button>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-3 text-sm">
            <div>
              <div className="text-gray-500">Invested value</div>
              <div className="font-medium">₹{totalInvested.toFixed(0)}</div>
            </div>
            <div>
              <div className="text-gray-500">1D returns</div>
              <div className="text-green-600 font-medium flex items-center gap-1">
                +₹0.52 (1.01%)
              </div>
            </div>
            <div>
              <div className="text-gray-500">Total returns</div>
              <div
                className={`font-medium ${
                  totalReturns < 0 ? "text-red-600" : "text-green-600"
                }`}
              >
                ₹{totalReturns.toFixed(2)} ({Math.abs(totalReturnPercent).toFixed(2)}%)
              </div>
            </div>
          </div>
        </div>

        {/* Holdings Table */}
        <div className="bg-white shadow-sm border rounded-lg overflow-hidden">
          <div className="grid grid-cols-5 text-xs font-semibold bg-gray-100 px-4 py-2 text-gray-600">
            <div>Company</div>
            <div className="text-right">Market price (1D%)</div>
            <div className="text-right">Returns (%)</div>
            <div className="text-right">Current (Invested)</div>
          </div>

          {holdings.map((stock, idx) => {
            const stockReturns = stock.currentValue - stock.invested;
            const stockReturnPercent = (stockReturns / stock.invested) * 100;
            const profit = stockReturns >= 0;

            return (
              <div
                key={idx}
                onClick={() => setSelectedStock(stock)}
                className="grid grid-cols-5 items-center px-4 py-3 border-t text-sm cursor-pointer hover:bg-gray-50"
              >
                <div>
                  <div className="font-medium text-gray-800">{stock.company}</div>
                  <div className="text-xs text-gray-500">
                    {stock.shares} shares • Avg. ₹{stock.avgPrice.toFixed(2)}
                  </div>
                </div>

                <div className="text-right">
                  ₹{stock.marketPrice.toFixed(2)}
                  <div
                    className={`text-xs ${
                      profit ? "text-green-600" : "text-red-600"
                    }`}
                  >
                    {profit ? "+" : ""}
                    {stock.dayChange.toFixed(2)} ({stock.dayChangePercent}%)
                  </div>
                </div>

                <div
                  className={`text-right font-medium ${
                    profit ? "text-green-600" : "text-red-600"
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
              </div>
            );
          })}
        </div>
      </div>

      {/* Right Buy/Sell Panel */}
      <div className="w-full md:w-[350px] bg-white shadow-sm border rounded-lg p-4 h-fit">
        {selectedStock ? (
          <>
            <div className="flex justify-between items-center mb-4">
              <div>
                <div className="font-semibold text-gray-800">
                  {selectedStock.company}
                </div>
                <div className="text-xs text-gray-500">
                  NSE ₹{selectedStock.marketPrice} (+{selectedStock.dayChangePercent}%)
                </div>
              </div>
              <button
                onClick={() => setSelectedStock(null)}
                className="text-gray-400 hover:text-gray-600"
              >
                ✕
              </button>
            </div>

            <div className="flex space-x-4 mb-4">
              <button className="px-3 py-1 bg-green-100 text-green-700 font-medium rounded">
                BUY
              </button>
              <button className="px-3 py-1 text-gray-600 font-medium rounded border">
                SELL
              </button>
            </div>

            <div className="flex gap-2 mb-3 text-sm">
              <span className="bg-gray-100 px-2 py-1 rounded">Delivery</span>
              <span className="bg-gray-100 px-2 py-1 rounded">Intraday</span>
              <span className="bg-gray-100 px-2 py-1 rounded">MTF 2.78x</span>
            </div>

            <div className="space-y-3">
              <div>
                <label className="text-sm text-gray-500">Qty NSE</label>
                <input
                  type="number"
                  className="w-full border rounded px-3 py-2 mt-1 text-sm"
                  placeholder="0"
                />
              </div>

              <div>
                <label className="text-sm text-gray-500">Price</label>
                <div className="flex gap-2 mt-1">
                  <input
                    type="text"
                    className="flex-1 border rounded px-3 py-2 text-sm"
                    placeholder="At market"
                    disabled
                  />
                  <button className="px-3 py-2 border rounded text-sm">
                    At market
                  </button>
                </div>
              </div>

              <div className="bg-yellow-50 border text-yellow-800 text-xs px-3 py-2 rounded">
                Market order might be subject to price fluctuation
              </div>

              <div className="text-xs text-gray-500 border-t pt-2">
                Balance: ₹0 <span className="float-right">Approx req: ₹0</span>
              </div>

              <button className="w-full mt-3 bg-green-600 hover:bg-green-700 text-white py-2 rounded font-medium">
                Buy
              </button>
            </div>
          </>
        ) : (
          <div className="flex flex-col items-center justify-center h-full text-sm text-gray-500">
            <div className="bg-green-100 w-10 h-10 flex items-center justify-center rounded-full mb-2">
              <span className="text-green-600 text-lg">+</span>
            </div>
            Select a stock to get started
          </div>
        )}
      </div>
    </div>
  );
};

export default Holdings;
