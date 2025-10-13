"use client";

import { useState } from "react";

export default function FOExplore() {
  // Dummy expiry dates
  const expiryDates = [
    "28 Oct 2025",
    "4 Nov 2025",
    "11 Nov 2025",
    "18 Nov 2025",
    "25 Nov 2025",
  ];

  // Dummy contracts data
  const topContracts = [
    {
      symbol: "NIFTY 50",
      type: "FUT",
      expiry: "28 Oct 2025",
      price: 20350,
      change: 120,
      changePercent: 0.59,
      volume: "1,20,345",
    },
    {
      symbol: "BANKNIFTY",
      type: "FUT",
      expiry: "28 Oct 2025",
      price: 44500,
      change: -300,
      changePercent: -0.67,
      volume: "90,876",
    },
    {
      symbol: "RELIANCE",
      type: "CE",
      expiry: "4 Nov 2025",
      strike: 2950,
      price: 35.5,
      change: 2.1,
      changePercent: 6.28,
      volume: "45,678",
    },
    {
      symbol: "TCS",
      type: "PE",
      expiry: "11 Nov 2025",
      strike: 3200,
      price: 28.3,
      change: -1.7,
      changePercent: -5.67,
      volume: "12,345",
    },
  ];

  const [selectedExpiry, setSelectedExpiry] = useState(expiryDates[0]);
  const [showFutures, setShowFutures] = useState(true);

  const filtered = topContracts.filter(
    (c) =>
      c.expiry === selectedExpiry &&
      (showFutures ? c.type === "FUT" : c.type !== "FUT")
  );

  return (
    <div className="p-6 bg-gray-50 min-h-screen space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-semibold text-gray-800">F&O Explore</h2>
        <div className="flex gap-2 text-sm">
          <button
            onClick={() => setShowFutures(true)}
            className={`px-4 py-1 rounded-full font-medium ${
              showFutures
                ? "bg-green-600 text-white"
                : "border border-gray-300 text-gray-600 hover:bg-gray-100"
            }`}
          >
            Futures
          </button>
          <button
            onClick={() => setShowFutures(false)}
            className={`px-4 py-1 rounded-full font-medium ${
              !showFutures
                ? "bg-green-600 text-white"
                : "border border-gray-300 text-gray-600 hover:bg-gray-100"
            }`}
          >
            Options
          </button>
        </div>
      </div>

      {/* Expiry selector */}
      <div className="flex gap-3 overflow-x-auto pb-2">
        {expiryDates.map((expiry) => (
          <button
            key={expiry}
            onClick={() => setSelectedExpiry(expiry)}
            className={`whitespace-nowrap px-4 py-2 rounded-full font-medium ${
              expiry === selectedExpiry
                ? "bg-green-600 text-white"
                : "bg-white border border-gray-200 text-gray-700 hover:bg-gray-100"
            }`}
          >
            {expiry}
          </button>
        ))}
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl shadow-md border overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 text-gray-500 border-b">
            <tr>
              <th className="text-left px-4 py-3">Contract</th>
              <th className="text-left px-4 py-3">LTP</th>
              <th className="text-left px-4 py-3">1D Change</th>
              <th className="text-left px-4 py-3">Volume</th>
            </tr>
          </thead>
          <tbody>
            {filtered.length > 0 ? (
              filtered.map((c, idx) => (
                <tr
                  key={idx}
                  className="hover:bg-gray-50 transition cursor-pointer"
                >
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-gray-800">
                        {c.symbol}
                      </span>
                      <span className="text-xs px-2 py-0.5 border rounded-full bg-gray-100 text-gray-600">
                        {c.type}
                      </span>
                      {c.strike && (
                        <span className="text-xs text-gray-500">
                          {c.strike}
                        </span>
                      )}
                    </div>
                  </td>
                  <td className="px-4 py-3">₹{c.price.toFixed(2)}</td>
                  <td
                    className={`px-4 py-3 font-medium ${
                      c.change < 0 ? "text-red-500" : "text-green-600"
                    }`}
                  >
                    {c.change < 0 ? "" : "+"}
                    {c.change.toFixed(2)} ({c.changePercent.toFixed(2)}%)
                  </td>
                  <td className="px-4 py-3 text-gray-600">{c.volume}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan={4}
                  className="text-center py-6 text-gray-500"
                >
                  No contracts for this expiry
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
