"use client";
import React, { useState } from "react";
import { Search, Edit2, Trash2, Check, Plus, TrendingUp, X } from "lucide-react";

export default function StocksWatchlist() {
  const [watchlistName, setWatchlistName] = useState("My Watchlist");
  const [isEditing, setIsEditing] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [stocks, setStocks] = useState([
    {
      name: "Tata Motors Ltd.",
      symbol: "TATAMOTORS",
      price: 678.95,
      change: -2.15,
      changePercent: -0.32,
      volume: "1,60,69,904",
    },
  ]);

  const suggestedStocks = [
    "SJVN Ltd.",
    "SBI Gold Fund",
    "Tata Communications Ltd.",
    "Tata Motors Ltd.",
    "Tata Investment Corporation Ltd.",
    "Yes Bank Ltd.",
  ];

  const handleAddStock = (stock) => {
    if (!stocks.find((s) => s.name === stock)) {
      setStocks([
        ...stocks,
        {
          name: stock,
          symbol: stock.toUpperCase().replace(/\s+/g, ""),
          price: 500 + Math.random() * 200,
          change: Math.random() > 0.5 ? 3.4 : -2.1,
          changePercent: Math.random() > 0.5 ? 0.45 : -0.32,
          volume: `${Math.floor(Math.random() * 10_000_000).toLocaleString()}`,
        },
      ]);
    }
  };

  const filteredSuggestions = suggestedStocks.filter((stock) =>
    stock.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleDeleteWatchlist = () => {
    setStocks([]);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Watchlist Header */}
      <div className="bg-white rounded-xl shadow-sm border p-4">
        <div className="flex justify-between items-center mb-4">
          <div className="flex items-center gap-2">
            <div className="flex gap-4">
              <button className="text-gray-800 font-medium border-b-2 border-green-600 pb-1">
                My Watchlist
              </button>
            </div>
          </div>

          <div className="flex gap-2">
            <button
              onClick={() => setIsModalOpen(true)}
              className="px-3 py-1.5 bg-gray-100 hover:bg-gray-200 rounded-md text-sm"
            >
              + Add stocks
            </button>
            <button
              onClick={() => setIsEditing(!isEditing)}
              className="px-3 py-1.5 border rounded-md text-sm hover:bg-gray-50"
            >
              {isEditing ? <Check size={16} /> : <Edit2 size={16} />}
              {isEditing ? " Done" : " Edit"}
            </button>
          </div>
        </div>

        {/* Editable Watchlist Name */}
        <div className="flex items-center gap-2 mb-4">
          {isEditing ? (
            <input
              value={watchlistName}
              onChange={(e) => setWatchlistName(e.target.value)}
              className="border px-2 py-1 rounded text-sm w-64"
            />
          ) : (
            <span className="font-medium">{watchlistName}</span>
          )}
          {isEditing && (
            <button
              onClick={handleDeleteWatchlist}
              className="flex items-center gap-1 text-red-500 text-sm hover:underline"
            >
              <Trash2 size={14} /> Delete watchlist
            </button>
          )}
        </div>

        {/* Watchlist Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="text-gray-500 border-b">
              <tr>
                <th className="text-left py-2 px-2">Company ({stocks.length})</th>
                <th className="text-left py-2 px-2">Trend</th>
                <th className="text-left py-2 px-2">Mkt price</th>
                <th className="text-left py-2 px-2">1D change</th>
                <th className="text-left py-2 px-2">1D vol</th>
                <th className="text-left py-2 px-2">52W perf</th>
              </tr>
            </thead>
            <tbody>
              {stocks.map((stock, idx) => (
                <tr
                  key={idx}
                  className="hover:bg-gray-50 border-b group transition"
                >
                  <td className="py-3 px-2 flex items-center gap-2">
                    <div className="w-8 h-8 bg-blue-100 flex items-center justify-center rounded-full">
                      <TrendingUp size={14} className="text-blue-600" />
                    </div>
                    <div>
                      <div className="font-medium text-gray-800">{stock.name}</div>
                      <div className="text-xs text-gray-500">{stock.symbol}</div>
                    </div>
                  </td>
                  <td className="py-3 px-2">
                    <div className="h-6 w-20 bg-red-200 rounded-sm"></div>
                  </td>
                  <td className="py-3 px-2">₹{stock.price.toFixed(2)}</td>
                  <td
                    className={`py-3 px-2 ${
                      stock.change < 0 ? "text-red-600" : "text-green-600"
                    }`}
                  >
                    {stock.change < 0 ? "-" : "+"}₹
                    {Math.abs(stock.change).toFixed(2)} (
                    {Math.abs(stock.changePercent).toFixed(2)}%)
                  </td>
                  <td className="py-3 px-2">{stock.volume}</td>
                  <td className="py-3 px-2 flex items-center gap-2">
                    <div className="flex-1 h-1 bg-gray-200 rounded-full">
                      <div className="h-1 bg-green-600 w-1/2 rounded-full"></div>
                    </div>
                    <div className="hidden group-hover:flex gap-1">
                      <button className="px-2 py-1 text-xs bg-green-600 text-white rounded">
                        B
                      </button>
                      <button className="px-2 py-1 text-xs bg-red-500 text-white rounded">
                        S
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {stocks.length === 0 && (
            <div className="text-center text-gray-500 text-sm py-6">
              No stocks in your watchlist
            </div>
          )}
        </div>
      </div>

      {/* Add Stocks Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-30 flex justify-center items-center z-50">
          <div className="bg-white rounded-xl shadow-lg w-96 max-h-[80vh] overflow-hidden flex flex-col">
            <div className="flex justify-between items-center border-b px-4 py-3">
              <h3 className="font-semibold text-gray-800">Add to My Watchlist</h3>
              <button
                onClick={() => setIsModalOpen(false)}
                className="text-green-600 font-medium"
              >
                Done
              </button>
            </div>

            <div className="p-3 border-b flex items-center gap-2">
              <Search size={16} className="text-gray-500" />
              <input
                type="text"
                placeholder="Search & add"
                className="flex-1 text-sm outline-none"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>

            <div className="flex-1 overflow-y-auto px-4 py-3 text-sm">
              <p className="text-gray-500 mb-2">Suggested stocks</p>
              {filteredSuggestions.map((stock, i) => (
                <div
                  key={i}
                  className="flex justify-between items-center py-2 border-b cursor-pointer hover:bg-gray-50"
                >
                  <div className="flex items-center gap-2">
                    <TrendingUp size={16} className="text-gray-500" />
                    <div>
                      <div className="font-medium text-gray-700">{stock}</div>
                      <div className="text-xs text-gray-400">
                        {stock.toUpperCase().replace(/\s+/g, "")}
                      </div>
                    </div>
                  </div>
                  <button
                    onClick={() => handleAddStock(stock)}
                    className="text-green-600 hover:text-green-700"
                  >
                    <Plus size={16} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
