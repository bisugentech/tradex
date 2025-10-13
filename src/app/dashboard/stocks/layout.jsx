"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";

export default function StocksLayout({ children }) {
  const [marketData, setMarketData] = useState([]);

  useEffect(() => {
    const data = [
      { name: "NIFTY", value: 25285.35, change: 103.55, percent: 0.41 },
      { name: "SENSEX", value: 82500.82, change: 328.72, percent: 0.40 },
      { name: "BANKNIFTY", value: 56609.75, change: 417.70, percent: 0.74 },
      { name: "MIDCPNIFTY", value: 13149.55, change: 115.00, percent: 0.88 },
    ];
    setMarketData(data);

    const interval = setInterval(() => {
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

  const tabs = [
    { name: "Explore", href: "/dashboard/stocks/explore" },
    { name: "Holdings", href: "/dashboard/stocks/holdings" },
    { name: "Positions", href: "/dashboard/stocks/positions" },
    { name: "Orders", href: "/dashboard/stocks/orders" },
    { name: "Watchlist", href: "/dashboard/stocks/watchlist" },
  ];

  return (
    <div className="bg-[#0d0f10] min-h-screen text-gray-200 transition-colors duration-300">
      {/* Top Navigation Tabs */}
      <div className="flex gap-6 mb-4 w-full border-b border-gray-800 px-6 pt-3">
        {tabs.map((tab) => (
          <Link
            key={tab.name}
            href={tab.href}
            className="relative pb-3 text-sm font-medium text-gray-400 hover:text-emerald-400 transition-colors duration-200 group"
          >
            {tab.name}
            <span className="absolute left-0 bottom-0 h-[2px] w-0 bg-emerald-500 group-hover:w-full transition-all duration-300 rounded-full"></span>
          </Link>
        ))}
      </div>

      {/* Live Market Ticker */}
      <div className="overflow-x-auto border-b border-gray-800 bg-[#111315]">
        <div className="flex gap-8 py-2 px-6 animate-scroll">
          {marketData.map((item) => (
            <motion.div
              key={item.name}
              className="flex items-center gap-2 whitespace-nowrap text-sm"
              initial={{ opacity: 0, y: -3 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
            >
              <span className="font-semibold text-gray-100">{item.name}</span>
              <span className="text-gray-400">{item.value.toLocaleString()}</span>
              <span
                className={`font-medium ${
                  item.change >= 0 ? "text-emerald-400" : "text-red-400"
                }`}
              >
                {item.change >= 0 ? "+" : ""}
                {item.change.toFixed(2)} ({item.percent.toFixed(2)}%)
              </span>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Page Content */}
      <div className="p-6">{children}</div>
    </div>
  );
}
