"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";

export default function StocksLayout({ children }) {
  const [marketData, setMarketData] = useState([]);

  // For demo, using mock data. Replace with API call.
  useEffect(() => {
    const data = [
      { name: "NIFTY", value: 25285.35, change: 103.55, percent: 0.41 },
      { name: "SENSEX", value: 82500.82, change: 328.72, percent: 0.40 },
      { name: "BANKNIFTY", value: 56609.75, change: 417.70, percent: 0.74 },
      { name: "MIDCPNIFTY", value: 13149.55, change: 115.00, percent: 0.88 },
    ];
    setMarketData(data);

    // Optional: update every 5 seconds for demo
    const interval = setInterval(() => {
      // Here you can fetch new API data
      setMarketData((prev) =>
        prev.map((item) => ({
          ...item,
          value: +(item.value + (Math.random() * 10 - 5)).toFixed(2),
          change: +(item.change + (Math.random() * 5 - 2.5)).toFixed(2),
          percent: +(item.percent + (Math.random() * 0.1 - 0.05)).toFixed(2),
        }))
      );
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div>
      {/* Tabs for Stocks */}
      <div className="flex gap-4 mb-4 w-full border-b pt-2">
        <Link href="/dashboard/stocks/explore" className="pb-2 hover:text-blue-500">
          Explore
        </Link>
        <Link href="/dashboard/stocks/holdings" className="pb-2 hover:text-blue-500">
          Holdings
        </Link>
        <Link href="/dashboard/stocks/positions" className="pb-2 hover:text-blue-500">
          Positions
        </Link>
        <Link href="/dashboard/stocks/orders" className="pb-2 hover:text-blue-500">
          Orders
        </Link>
        <Link href="/dashboard/stocks/watchlist" className="pb-2 hover:text-blue-500">
          Watchlist
        </Link>
      </div>
       {/* Market Ticker */}
      <div className="flex gap-6 overflow-x-auto py-2 px-4 text-sm bg-gray-50 border-b">
        {marketData.map((item) => (
          <div key={item.name} className="flex gap-1 whitespace-nowrap">
            <span className="font-semibold">{item.name}</span>
            <span>{item.value.toLocaleString()}</span>
            <span className={item.change >= 0 ? "text-green-600" : "text-red-600"}>
              {item.change >= 0 ? "+" : ""}
              {item.change.toFixed(2)} ({item.percent.toFixed(2)}%)
            </span>
          </div>
        ))}
      </div>
      {/* Page content */}
      <div className="">{children}</div>
    </div>
  );
}
