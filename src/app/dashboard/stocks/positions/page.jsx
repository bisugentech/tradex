import React from "react";
import { TrendingUp, TrendingDown } from "lucide-react";

export default function StocksPositions() {
  const positions = [
    {
      name: "Tata Motors Ltd.",
      symbol: "TATAMOTORS",
      qty: 15,
      avgCost: 675.4,
      ltp: 682.9,
      pnl: 112.5,
      pnlPercent: 1.11,
    },
    {
      name: "SBI Ltd.",
      symbol: "SBIN",
      qty: 10,
      avgCost: 755.2,
      ltp: 749.0,
      pnl: -62,
      pnlPercent: -0.82,
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="bg-white rounded-xl shadow-sm border overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 text-gray-500 border-b">
            <tr>
              <th className="text-left px-4 py-2">Company</th>
              <th className="text-left px-4 py-2">Qty.</th>
              <th className="text-left px-4 py-2">Avg. cost</th>
              <th className="text-left px-4 py-2">LTP</th>
              <th className="text-left px-4 py-2">P&L</th>
            </tr>
          </thead>
          <tbody>
            {positions.map((p, i) => (
              <tr
                key={i}
                className="border-b hover:bg-gray-50 transition group"
              >
                <td className="px-4 py-3 flex items-center gap-2">
                  <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center">
                    {p.pnl >= 0 ? (
                      <TrendingUp size={16} className="text-green-600" />
                    ) : (
                      <TrendingDown size={16} className="text-red-500" />
                    )}
                  </div>
                  <div>
                    <div className="font-medium text-gray-800">{p.name}</div>
                    <div className="text-xs text-gray-500">{p.symbol}</div>
                  </div>
                </td>
                <td className="px-4 py-3">{p.qty}</td>
                <td className="px-4 py-3">₹{p.avgCost.toFixed(2)}</td>
                <td className="px-4 py-3">₹{p.ltp.toFixed(2)}</td>
                <td
                  className={`px-4 py-3 font-medium ${
                    p.pnl >= 0 ? "text-green-600" : "text-red-500"
                  }`}
                >
                  ₹{p.pnl.toFixed(2)} ({p.pnlPercent}%)
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {positions.length === 0 && (
          <div className="text-center text-gray-500 py-10 text-sm">
            No open positions today
          </div>
        )}
      </div>
    </div>
  );
}
