"use client";
import { useState, useMemo } from "react";
import { TrendingUp, TrendingDown, Star, Search, ArrowUpRight, Sparkles, Filter, ChevronRight } from "lucide-react";
import { useRouter } from "next/navigation";

export default function MutualFundsExplore() {
  const router = useRouter();
  const categories = ["Equity", "Debt", "Hybrid", "Tax Saver", "Index", "Sectoral"];
  const [activeCategory, setActiveCategory] = useState("Equity");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("1year"); // 1year, 3year, aum

  const topFunds = [
    {
      name: "Parag Parikh Flexi Cap Fund - Direct Plan - Growth",
      rating: 5,
      oneYear: 24.5,
      threeYear: 18.7,
      fiveYear: 16.2,
      aum: "₹62,000 Cr",
      risk: "High",
      category: "Equity",
    },
    {
      name: "Axis Bluechip Fund - Direct Plan - Growth",
      rating: 4,
      oneYear: 21.2,
      threeYear: 16.3,
      fiveYear: 14.8,
      aum: "₹34,500 Cr",
      risk: "Moderate",
      category: "Equity",
    },
    {
      name: "Mirae Asset Large Cap Fund - Direct Plan - Growth",
      rating: 4,
      oneYear: 20.1,
      threeYear: 15.9,
      fiveYear: 14.2,
      aum: "₹32,800 Cr",
      risk: "Moderate",
      category: "Equity",
    },
    {
      name: "Quant ELSS Tax Saver Fund - Direct Plan - Growth",
      rating: 5,
      oneYear: 28.3,
      threeYear: 21.5,
      fiveYear: 18.9,
      aum: "₹12,400 Cr",
      risk: "High",
      category: "Tax Saver",
    },
    {
      name: "ICICI Pru Corporate Bond Fund - Direct Plan - Growth",
      rating: 4,
      oneYear: 7.5,
      threeYear: 6.8,
      fiveYear: 6.5,
      aum: "₹18,200 Cr",
      risk: "Low",
      category: "Debt",
    },
    {
      name: "HDFC Hybrid Equity Fund - Direct Plan - Growth",
      rating: 4,
      oneYear: 15.5,
      threeYear: 10.7,
      fiveYear: 9.8,
      aum: "₹24,600 Cr",
      risk: "Moderate",
      category: "Hybrid",
    },
  ];

  const categoryFunds = {
    Equity: [
      { name: "Parag Parikh Flexi Cap", oneYear: 24.5, threeYear: 18.7, risk: "High" },
      { name: "Axis Bluechip Fund", oneYear: 21.2, threeYear: 16.3, risk: "Moderate" },
      { name: "HDFC Top 100 Fund", oneYear: 19.8, threeYear: 14.6, risk: "Moderate" },
      { name: "Mirae Asset Large Cap", oneYear: 20.1, threeYear: 15.9, risk: "Moderate" },
      { name: "SBI Bluechip Fund", oneYear: 18.9, threeYear: 14.2, risk: "Moderate" },
    ],
    Debt: [
      { name: "ICICI Pru Corporate Bond", oneYear: 7.5, threeYear: 6.8, risk: "Low" },
      { name: "HDFC Short Term Debt Fund", oneYear: 6.8, threeYear: 6.1, risk: "Low" },
      { name: "Axis Treasury Advantage Fund", oneYear: 6.3, threeYear: 5.9, risk: "Low" },
      { name: "SBI Magnum Income Fund", oneYear: 7.2, threeYear: 6.5, risk: "Low" },
    ],
    Hybrid: [
      { name: "ICICI Pru Equity & Debt Fund", oneYear: 16.2, threeYear: 11.4, risk: "Moderate" },
      { name: "HDFC Hybrid Equity Fund", oneYear: 15.5, threeYear: 10.7, risk: "Moderate" },
      { name: "Axis Hybrid Fund", oneYear: 14.2, threeYear: 10.1, risk: "Moderate" },
      { name: "SBI Equity Hybrid Fund", oneYear: 14.8, threeYear: 10.5, risk: "Moderate" },
    ],
    "Tax Saver": [
      { name: "Quant ELSS Tax Saver", oneYear: 28.3, threeYear: 21.5, risk: "High" },
      { name: "Axis Long Term Equity", oneYear: 23.4, threeYear: 16.8, risk: "Moderate" },
      { name: "Mirae Asset ELSS Tax Saver", oneYear: 25.1, threeYear: 19.3, risk: "High" },
      { name: "DSP ELSS Tax Saver", oneYear: 22.1, threeYear: 15.9, risk: "Moderate" },
    ],
    Index: [
      { name: "Nippon India Nifty 50 Index Fund", oneYear: 22.3, threeYear: 15.4, risk: "Moderate" },
      { name: "UTI Nifty Index Fund", oneYear: 22.2, threeYear: 15.3, risk: "Moderate" },
      { name: "HDFC Index Fund – Sensex Plan", oneYear: 21.9, threeYear: 15.2, risk: "Moderate" },
      { name: "ICICI Pru Nifty Index Fund", oneYear: 22.1, threeYear: 15.3, risk: "Moderate" },
    ],
    Sectoral: [
      { name: "Tata Digital India Fund", oneYear: 36.8, threeYear: 28.5, risk: "Very High" },
      { name: "ICICI Pru Technology Fund", oneYear: 34.9, threeYear: 27.1, risk: "Very High" },
      { name: "Nippon Pharma Fund", oneYear: 17.2, threeYear: 15.6, risk: "High" },
      { name: "SBI Banking & Financial Services", oneYear: 29.4, threeYear: 22.3, risk: "Very High" },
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
    {
      logo: "https://assets-netstorage.groww.in/mf-assets/logos/icici.png",
      name: "ICICI Pru Technology Fund",
      headline: "Tech funds outperform as AI boom continues to drive sector growth",
      source: "Business Standard",
      time: "5 hours ago",
    },
  ];

  // Filtered and sorted top funds
  const filteredTopFunds = useMemo(() => {
    let funds = topFunds.filter(fund =>
      fund.name.toLowerCase().includes(searchQuery.toLowerCase())
    );

    funds.sort((a, b) => {
      if (sortBy === "1year") return b.oneYear - a.oneYear;
      if (sortBy === "3year") return b.threeYear - a.threeYear;
      if (sortBy === "aum") return parseFloat(b.aum.replace(/[₹,Cr]/g, "")) - parseFloat(a.aum.replace(/[₹,Cr]/g, ""));
      return 0;
    });

    return funds;
  }, [searchQuery, sortBy]);

  const handleNavigate = (fundName) => {
    const slug = fundName.toLowerCase().replace(/ /g, "-");
    router.push(`/dashboard/mutual-funds/${slug}`);
  };

  const getRiskColor = (risk) => {
    switch(risk) {
      case "Low": return "bg-blue-100 text-blue-700";
      case "Moderate": return "bg-yellow-100 text-yellow-700";
      case "High": return "bg-orange-100 text-orange-700";
      case "Very High": return "bg-red-100 text-red-700";
      default: return "bg-gray-100 text-gray-700";
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-green-50/30 relative overflow-hidden">
      {/* Subtle pattern overlay */}
      <div className="absolute inset-0 opacity-[0.03] bg-[radial-gradient(circle_at_1px_1px,#000_0.5px,transparent_0)] bg-[length:24px_24px]" />
      
      <div className="relative p-6 max-w-7xl mx-auto space-y-10">
        {/* Header with Search */}
        <div className="space-y-4">
          <div className="flex items-start justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 tracking-tight flex items-center gap-2">
                <Sparkles className="text-green-600" size={28} />
                Mutual Funds Explorer
              </h1>
              <p className="text-gray-500 mt-1">Discover top-performing funds across categories</p>
            </div>
            
            {/* Quick Stats */}
            <div className="flex gap-3">
              <div className="bg-white/80 backdrop-blur-sm border border-green-200 rounded-xl px-4 py-2">
                <p className="text-xs text-gray-600">Total Funds</p>
                <p className="text-xl font-bold text-green-600">{topFunds.length}</p>
              </div>
              <div className="bg-white/80 backdrop-blur-sm border border-gray-200 rounded-xl px-4 py-2">
                <p className="text-xs text-gray-600">Categories</p>
                <p className="text-xl font-bold text-gray-900">{categories.length}</p>
              </div>
            </div>
          </div>

          {/* Search & Sort */}
          <div className="flex gap-3">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
              <input
                type="text"
                placeholder="Search funds by name..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent bg-white/70 backdrop-blur-sm"
              />
            </div>
            
            <div className="flex gap-2">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-4 py-3 rounded-xl border border-gray-200 bg-white/70 backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-green-500 text-sm font-medium text-gray-700"
              >
                <option value="1year">1Y Returns</option>
                <option value="3year">3Y Returns</option>
                <option value="aum">AUM</option>
              </select>
            </div>
          </div>
        </div>

        {/* Top Rated Funds */}
        <div>
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-2xl font-bold text-gray-900">Top rated mutual funds</h2>
            <div className="flex items-center gap-1 text-yellow-500">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={16} fill="currentColor" />
              ))}
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredTopFunds.map((fund, idx) => (
              <div
                key={idx}
                onClick={() => handleNavigate(fund.name)}
                className="group rounded-xl border border-gray-200 bg-white/80 backdrop-blur-sm p-5 shadow-sm hover:shadow-xl hover:border-green-300 transition-all cursor-pointer relative overflow-hidden"
              >
                {/* Gradient accent */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-green-100 to-transparent rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity" />
                
                <div className="relative">
                  {/* Header */}
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <div className="flex">
                        {[...Array(fund.rating)].map((_, i) => (
                          <Star key={i} size={14} fill="#eab308" className="text-yellow-500" />
                        ))}
                      </div>
                      <span className={`px-2 py-0.5 rounded-md text-xs font-medium ${getRiskColor(fund.risk)}`}>
                        {fund.risk}
                      </span>
                    </div>
                    <ArrowUpRight className="text-gray-400 group-hover:text-green-600 transition" size={18} />
                  </div>

                  {/* Fund Name */}
                  <h3 className="text-gray-900 font-semibold mb-4 line-clamp-2 min-h-[3rem]">
                    {fund.name}
                  </h3>

                  {/* Returns Grid */}
                  <div className="space-y-2 mb-4">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-500">1Y Return</span>
                      <span className={`font-semibold flex items-center gap-1 ${
                        fund.oneYear >= 0 ? "text-green-600" : "text-red-500"
                      }`}>
                        {fund.oneYear >= 0 ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
                        {fund.oneYear}%
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-500">3Y Return</span>
                      <span className={`font-semibold flex items-center gap-1 ${
                        fund.threeYear >= 0 ? "text-green-600" : "text-red-500"
                      }`}>
                        {fund.threeYear >= 0 ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
                        {fund.threeYear}%
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-500">5Y Return</span>
                      <span className={`font-semibold flex items-center gap-1 ${
                        fund.fiveYear >= 0 ? "text-green-600" : "text-red-500"
                      }`}>
                        {fund.fiveYear >= 0 ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
                        {fund.fiveYear}%
                      </span>
                    </div>
                  </div>

                  {/* Footer */}
                  <div className="pt-3 border-t border-gray-100 flex justify-between items-center">
                    <div>
                      <p className="text-xs text-gray-500">AUM</p>
                      <p className="font-semibold text-gray-900">{fund.aum}</p>
                    </div>
                    <span className="px-3 py-1 bg-gray-100 rounded-lg text-xs font-medium text-gray-700">
                      {fund.category}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Funds by Category */}
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-5">Funds by category</h2>
          
          {/* Category Pills */}
          <div className="flex gap-2 mb-5 overflow-x-auto pb-2 scrollbar-hide">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-5 py-2.5 rounded-full font-medium whitespace-nowrap transition-all ${
                  cat === activeCategory
                    ? "bg-gradient-to-r from-green-600 to-green-700 text-white shadow-lg shadow-green-200"
                    : "border-2 border-gray-200 text-gray-700 hover:border-green-300 hover:bg-green-50"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Category Table */}
          <div className="bg-white/80 backdrop-blur-sm rounded-xl border border-gray-200 shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gradient-to-r from-gray-50 to-green-50/30 border-b border-gray-200">
                  <tr>
                    <th className="text-left px-5 py-4 text-sm font-semibold text-gray-700">Fund Name</th>
                    <th className="text-left px-5 py-4 text-sm font-semibold text-gray-700">Risk</th>
                    <th className="text-right px-5 py-4 text-sm font-semibold text-gray-700">1Y Return</th>
                    <th className="text-right px-5 py-4 text-sm font-semibold text-gray-700">3Y Return</th>
                    <th className="text-center px-5 py-4 text-sm font-semibold text-gray-700"></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {categoryFunds[activeCategory].map((fund, idx) => (
                    <tr
                      key={idx}
                      onClick={() => handleNavigate(fund.name)}
                      className="hover:bg-green-50/50 transition cursor-pointer group"
                    >
                      <td className="px-5 py-4">
                        <span className="font-medium text-gray-900 group-hover:text-green-700 transition">
                          {fund.name}
                        </span>
                      </td>
                      <td className="px-5 py-4">
                        <span className={`px-2.5 py-1 rounded-md text-xs font-medium ${getRiskColor(fund.risk)}`}>
                          {fund.risk}
                        </span>
                      </td>
                      <td className="px-5 py-4 text-right">
                        <span className={`font-semibold inline-flex items-center gap-1 ${
                          fund.oneYear >= 0 ? "text-green-600" : "text-red-500"
                        }`}>
                          {fund.oneYear >= 0 ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
                          {fund.oneYear}%
                        </span>
                      </td>
                      <td className="px-5 py-4 text-right">
                        <span className={`font-semibold inline-flex items-center gap-1 ${
                          fund.threeYear >= 0 ? "text-green-600" : "text-red-500"
                        }`}>
                          {fund.threeYear >= 0 ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
                          {fund.threeYear}%
                        </span>
                      </td>
                      <td className="px-5 py-4 text-center">
                        <ChevronRight className="text-gray-400 group-hover:text-green-600 transition inline" size={18} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Funds in News */}
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-5">Funds in news</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {fundsInNews.map((news, idx) => (
              <div
                key={idx}
                onClick={() => handleNavigate(news.name)}
                className="group border border-gray-200 rounded-xl p-5 bg-white/80 backdrop-blur-sm hover:shadow-lg hover:border-green-300 transition-all cursor-pointer"
              >
                <div className="flex gap-4 mb-3">
                  <img
                    src={news.logo}
                    alt={news.name}
                    className="w-12 h-12 rounded-lg bg-gray-100 object-contain flex-shrink-0"
                    onError={(e) => {
                      e.target.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='48' height='48'%3E%3Crect fill='%23e5e7eb' width='48' height='48'/%3E%3C/svg%3E";
                    }}
                  />
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-gray-900 text-sm line-clamp-1 group-hover:text-green-700 transition">
                      {news.name}
                    </p>
                    <div className="flex items-center gap-1 text-xs text-gray-500 mt-1">
                      <span>{news.source}</span>
                      <span>•</span>
                      <span>{news.time}</span>
                    </div>
                  </div>
                </div>
                <p className="text-gray-700 text-sm line-clamp-2 leading-relaxed">
                  {news.headline}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Recently Viewed */}
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-5">Recently viewed</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {topFunds.slice(0, 3).map((fund, idx) => (
              <div
                key={idx}
                onClick={() => handleNavigate(fund.name)}
                className="rounded-xl border border-gray-200 bg-white/80 backdrop-blur-sm p-5 shadow-sm hover:shadow-lg hover:border-green-300 transition-all cursor-pointer"
              >
                <div className="flex items-start justify-between mb-3">
                  <h3 className="text-gray-900 font-semibold text-sm line-clamp-2 flex-1">
                    {fund.name}
                  </h3>
                  <ArrowUpRight className="text-gray-400 hover:text-green-600 transition ml-2 flex-shrink-0" size={16} />
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-500">1Y Return</span>
                  <span className={`font-semibold flex items-center gap-1 ${
                    fund.oneYear >= 0 ? "text-green-600" : "text-red-500"
                  }`}>
                    {fund.oneYear >= 0 ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
                    {fund.oneYear}%
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}