"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function MutualFundsExplore() {
  const router = useRouter();
  const categories = ["Equity", "Debt", "Hybrid", "Tax Saver", "Index", "Sectoral"];
  const [activeCategory, setActiveCategory] = useState("Equity");

  const topFunds = [
    {
      name: "Parag Parikh Flexi Cap Fund - Direct Plan - Growth",
      rating: 5,
      oneYear: 24.5,
      threeYear: 18.7,
      aum: "₹62,000 Cr",
    },
    {
      name: "Axis Bluechip Fund - Direct Plan - Growth",
      rating: 4,
      oneYear: 21.2,
      threeYear: 16.3,
      aum: "₹34,500 Cr",
    },
    {
      name: "Mirae Asset Large Cap Fund - Direct Plan - Growth",
      rating: 4,
      oneYear: 20.1,
      threeYear: 15.9,
      aum: "₹32,800 Cr",
    },
    {
      name: "Quant ELSS Tax Saver Fund - Direct Plan - Growth",
      rating: 5,
      oneYear: 28.3,
      threeYear: 21.5,
      aum: "₹12,400 Cr",
    },
  ];

  const categoryFunds = {
    Equity: [
      { name: "Parag Parikh Flexi Cap", oneYear: 24.5, threeYear: 18.7 },
      { name: "Axis Bluechip Fund", oneYear: 21.2, threeYear: 16.3 },
      { name: "HDFC Top 100 Fund", oneYear: 19.8, threeYear: 14.6 },
    ],
    Debt: [
      { name: "ICICI Pru Corporate Bond", oneYear: 7.5, threeYear: 6.8 },
      { name: "HDFC Short Term Debt Fund", oneYear: 6.8, threeYear: 6.1 },
      { name: "Axis Treasury Advantage Fund", oneYear: 6.3, threeYear: 5.9 },
    ],
    Hybrid: [
      { name: "ICICI Pru Equity & Debt Fund", oneYear: 16.2, threeYear: 11.4 },
      { name: "HDFC Hybrid Equity Fund", oneYear: 15.5, threeYear: 10.7 },
      { name: "Axis Hybrid Fund", oneYear: 14.2, threeYear: 10.1 },
    ],
    "Tax Saver": [
      { name: "Quant ELSS Tax Saver", oneYear: 28.3, threeYear: 21.5 },
      { name: "Axis Long Term Equity", oneYear: 23.4, threeYear: 16.8 },
      { name: "Mirae Asset ELSS Tax Saver", oneYear: 25.1, threeYear: 19.3 },
    ],
    Index: [
      { name: "Nippon India Nifty 50 Index Fund", oneYear: 22.3, threeYear: 15.4 },
      { name: "UTI Nifty Index Fund", oneYear: 22.2, threeYear: 15.3 },
      { name: "HDFC Index Fund – Sensex Plan", oneYear: 21.9, threeYear: 15.2 },
    ],
    Sectoral: [
      { name: "Tata Digital India Fund", oneYear: 36.8, threeYear: 28.5 },
      { name: "ICICI Pru Technology Fund", oneYear: 34.9, threeYear: 27.1 },
      { name: "Nippon Pharma Fund", oneYear: 17.2, threeYear: 15.6 },
    ],
  };

  const fundsInNews = [
    {
      logo: "https://assets-netstorage.groww.in/mf-assets/logos/paragparikh.png",
      name: "Parag Parikh Flexi Cap Fund",
      headline: "PPFAS Flexi Cap fund sees record inflows amid market rally",
      source: "Moneycontrol",
      time: "2 hours ago",
    },
    {
      logo: "https://assets-netstorage.groww.in/mf-assets/logos/axis.png",
      name: "Axis Bluechip Fund",
      headline: "Axis Bluechip delivers consistent alpha over benchmark indices",
      source: "Economic Times",
      time: "3 hours ago",
    },
  ];

  const handleNavigate = (fundName) => {
    const slug = fundName.toLowerCase().replace(/ /g, "-");
    router.push(`/dashboard/mutual-funds/${slug}`);
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen space-y-10">
      {/* === Top Rated Funds === */}
      <div>
        <h2 className="text-2xl font-semibold mb-4">Top rated mutual funds</h2>
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
          {topFunds.map((fund) => (
            <div
              key={fund.name}
              onClick={() => handleNavigate(fund.name)}
              className="rounded-xl border border-gray-200 bg-white p-4 shadow hover:shadow-md transition cursor-pointer"
            >
              <div className="text-gray-800 font-medium mb-1">{fund.name}</div>
              <div className="flex justify-between text-sm text-gray-500 mb-1">
                <span>1Y Return</span>
                <span
                  className={`font-medium ${
                    fund.oneYear >= 0 ? "text-green-600" : "text-red-500"
                  }`}
                >
                  {fund.oneYear}%
                </span>
              </div>
              <div className="flex justify-between text-sm text-gray-500 mb-1">
                <span>3Y Return</span>
                <span
                  className={`font-medium ${
                    fund.threeYear >= 0 ? "text-green-600" : "text-red-500"
                  }`}
                >
                  {fund.threeYear}%
                </span>
              </div>
              <div className="flex justify-between text-sm text-gray-500">
                <span>AUM</span>
                <span className="font-medium text-gray-800">{fund.aum}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* === Funds by Category === */}
      <div>
        <h2 className="text-2xl font-semibold mb-4">Funds by category</h2>
        <div className="flex gap-2 mb-4 overflow-x-auto pb-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-1 rounded-full font-medium ${
                cat === activeCategory
                  ? "bg-green-600 text-white"
                  : "border border-gray-300 text-gray-600 hover:bg-gray-100"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="bg-white rounded-xl border shadow-md">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 text-gray-500 border-b">
              <tr>
                <th className="text-left px-4 py-3">Fund</th>
                <th className="text-left px-4 py-3">1Y Return</th>
                <th className="text-left px-4 py-3">3Y Return</th>
              </tr>
            </thead>
            <tbody>
              {categoryFunds[activeCategory].map((fund, idx) => (
                <tr
                  key={idx}
                  onClick={() => handleNavigate(fund.name)}
                  className="hover:bg-gray-50 transition cursor-pointer"
                >
                  <td className="px-4 py-3 font-medium text-gray-800">{fund.name}</td>
                  <td
                    className={`px-4 py-3 ${
                      fund.oneYear >= 0 ? "text-green-600" : "text-red-500"
                    }`}
                  >
                    {fund.oneYear}%
                  </td>
                  <td
                    className={`px-4 py-3 ${
                      fund.threeYear >= 0 ? "text-green-600" : "text-red-500"
                    }`}
                  >
                    {fund.threeYear}%
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* === Funds in News === */}
      <div>
        <h2 className="text-2xl font-semibold mb-6">Funds in news</h2>
        <div className="grid grid-cols-2 gap-6">
          {fundsInNews.map((news, idx) => (
            <div
              key={idx}
              onClick={() => handleNavigate(news.name)}
              className="border border-gray-200 rounded-xl p-4 flex gap-4 bg-white hover:shadow-md transition cursor-pointer"
            >
              <img
                src={news.logo}
                alt={news.name}
                className="w-12 h-12 rounded-md bg-gray-100 object-contain"
              />
              <div className="flex-1">
                <div className="flex justify-between items-center mb-1">
                  <p className="font-semibold text-gray-800">{news.name}</p>
                </div>
                <p className="text-gray-700 text-sm mb-2 line-clamp-2">
                  {news.headline}
                </p>
                <p className="text-gray-500 text-xs">
                  {news.source} • {news.time}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* === Recently Viewed === */}
      <div>
        <h2 className="text-2xl font-semibold mb-4">Recently viewed</h2>
        <div className="grid grid-cols-3 gap-4">
          {topFunds.slice(0, 3).map((fund) => (
            <div
              key={fund.name}
              onClick={() => handleNavigate(fund.name)}
              className="rounded-xl border border-gray-200 bg-white p-4 shadow hover:shadow-md transition cursor-pointer"
            >
              <div className="text-gray-800 font-medium mb-1">{fund.name}</div>
              <div className="text-sm text-gray-500">
                1Y Return:{" "}
                <span
                  className={`font-medium ${
                    fund.oneYear >= 0 ? "text-green-600" : "text-red-500"
                  }`}
                >
                  {fund.oneYear}%
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
