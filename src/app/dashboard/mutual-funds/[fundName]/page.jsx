"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  BarChart,
  Bar,
  ResponsiveContainer,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import {
  TrendingUp,
  TrendingDown,
  ArrowLeft,
  Info,
  DollarSign,
  PieChart as PieChartIcon,
  Activity,
  Award,
  AlertCircle,
  CheckCircle,
  XCircle,
  Calendar,
  Target,
  Zap,
  Shield,
} from "lucide-react";

export default function MutualFundDetails() {
  const { fundName } = useParams();

  // Enhanced chart data
  const performanceData = [
    { month: "Jan", value: 100, benchmark: 100 },
    { month: "Feb", value: 105, benchmark: 102 },
    { month: "Mar", value: 108, benchmark: 104 },
    { month: "Apr", value: 112, benchmark: 108 },
    { month: "May", value: 120, benchmark: 115 },
    { month: "Jun", value: 118, benchmark: 113 },
    { month: "Jul", value: 124, benchmark: 118 },
    { month: "Aug", value: 130, benchmark: 122 },
    { month: "Sep", value: 132, benchmark: 125 },
    { month: "Oct", value: 138, benchmark: 128 },
    { month: "Nov", value: 142, benchmark: 131 },
    { month: "Dec", value: 148, benchmark: 135 },
  ];

  const returnsComparison = [
    { period: "1Y", fund: 24.5, category: 20.2, benchmark: 18.5 },
    { period: "3Y", fund: 18.7, category: 15.3, benchmark: 14.2 },
    { period: "5Y", fund: 16.2, category: 13.8, benchmark: 12.5 },
  ];

  const sectorAllocation = [
    { name: "Financial Services", value: 28, color: "#16a34a" },
    { name: "Technology", value: 22, color: "#2563eb" },
    { name: "Healthcare", value: 15, color: "#dc2626" },
    { name: "Consumer Goods", value: 18, color: "#ea580c" },
    { name: "Others", value: 17, color: "#8b5cf6" },
  ];

  // Enhanced fund data
  const fund = {
    name: fundName.replace(/-/g, " "),
    fullName: "Parag Parikh Flexi Cap Fund - Direct Plan - Growth",
    category: "Equity - Flexi Cap",
    fundSize: "₹62,000 Cr",
    expenseRatio: "0.68%",
    risk: "Moderately High",
    return3Y: "18.7%",
    return5Y: "16.2%",
    minSIP: "₹500",
    minLumpsum: "₹5,000",
    exitLoad: "2% (if redeemed within 1 year)",
    rating: 5,
    amc: "PPFAS Asset Management",
    launched: "May 2013",
    nav: "₹58.42",
    navChange: "+0.85",
    navChangePercent: "+1.48%",
  };

  const [investmentType, setInvestmentType] = useState("monthly");
  const [amount, setAmount] = useState(5000);
  const [years, setYears] = useState(5);
  const [timeframe, setTimeframe] = useState("1Y");
  const expectedReturnRate = 12;

  const calculateReturns = () => {
    const monthlyRate = expectedReturnRate / 12 / 100;
    const months = years * 12;
    let totalInvestment = 0;
    let maturity = 0;

    if (investmentType === "monthly") {
      totalInvestment = amount * months;
      maturity =
        (amount * ((Math.pow(1 + monthlyRate, months) - 1) / monthlyRate) * (1 + monthlyRate));
    } else {
      totalInvestment = amount;
      maturity = amount * Math.pow(1 + expectedReturnRate / 100, years);
    }

    return { totalInvestment, maturity, gain: maturity - totalInvestment };
  };

  const { totalInvestment, maturity, gain } = calculateReturns();

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white px-3 py-2 rounded-lg shadow-lg border border-gray-200">
          <p className="text-sm font-semibold text-gray-800">{payload[0].payload.month}</p>
          <p className="text-sm text-green-600">Fund: ₹{payload[0].value}</p>
          {payload[1] && (
            <p className="text-sm text-gray-500">Benchmark: ₹{payload[1].value}</p>
          )}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-green-50/20 relative overflow-hidden">
      {/* Subtle pattern overlay */}
      <div className="absolute inset-0 opacity-[0.03] bg-[radial-gradient(circle_at_1px_1px,#000_0.5px,transparent_0)] bg-[length:24px_24px]" />

      <div className="relative p-6 max-w-7xl mx-auto space-y-6">
        {/* Back Button */}
        <button className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition group">
          <ArrowLeft size={20} className="group-hover:-translate-x-1 transition" />
          <span className="font-medium">Back to Explorer</span>
        </button>

        {/* Header Section */}
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-sm border border-gray-200 p-6">
          <div className="flex flex-col lg:flex-row justify-between gap-6">
            <div className="flex-1">
              <div className="flex items-start gap-3 mb-2">
                <div className="p-2 bg-green-100 rounded-lg">
                  <Activity className="text-green-600" size={24} />
                </div>
                <div className="flex-1">
                  <h1 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-1">
                    {fund.fullName}
                  </h1>
                  <p className="text-gray-500 text-sm">{fund.amc} • Launched {fund.launched}</p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 mt-4">
                <div className="flex items-center gap-1">
                  {[...Array(fund.rating)].map((_, i) => (
                    <Award key={i} size={16} fill="#eab308" className="text-yellow-500" />
                  ))}
                </div>
                <span className="px-3 py-1.5 bg-blue-100 text-blue-700 rounded-lg text-sm font-medium">
                  {fund.category}
                </span>
                <span className="px-3 py-1.5 bg-orange-100 text-orange-700 rounded-lg text-sm font-medium flex items-center gap-1">
                  <Shield size={14} />
                  {fund.risk}
                </span>
                <span className="px-3 py-1.5 bg-green-100 text-green-700 rounded-lg text-sm font-medium flex items-center gap-1">
                  <TrendingUp size={14} />
                  3Y: {fund.return3Y}
                </span>
              </div>
            </div>

            {/* NAV Section */}
            <div className="lg:text-right">
              <p className="text-sm text-gray-500 mb-1">Current NAV</p>
              <p className="text-3xl font-bold text-gray-900 mb-1">{fund.nav}</p>
              <div className="flex items-center gap-2 justify-end">
                <span className="text-green-600 font-semibold flex items-center gap-1">
                  <TrendingUp size={16} />
                  {fund.navChange}
                </span>
                <span className="text-green-600 text-sm">({fund.navChangePercent})</span>
              </div>
              <button className="mt-4 w-full lg:w-auto px-6 py-3 bg-gradient-to-r from-green-600 to-green-700 text-white rounded-xl font-semibold hover:shadow-lg hover:shadow-green-200 transition-all flex items-center justify-center gap-2">
                <Zap size={18} />
                Invest Now
              </button>
            </div>
          </div>
        </div>

        {/* Quick Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: "Fund Size", value: fund.fundSize, icon: PieChartIcon, color: "blue" },
            { label: "Expense Ratio", value: fund.expenseRatio, icon: DollarSign, color: "purple" },
            { label: "Min SIP", value: fund.minSIP, icon: Calendar, color: "green" },
            { label: "5Y Return", value: fund.return5Y, icon: Target, color: "orange" },
          ].map((stat, idx) => (
            <div
              key={idx}
              className="bg-white/80 backdrop-blur-sm rounded-xl p-4 border border-gray-200 hover:shadow-md transition"
            >
              <div className="flex items-center gap-2 mb-2">
                <div className={`p-2 rounded-lg bg-${stat.color}-100`}>
                  <stat.icon size={18} className={`text-${stat.color}-600`} />
                </div>
              </div>
              <p className="text-gray-500 text-xs mb-1">{stat.label}</p>
              <p className="text-xl font-bold text-gray-900">{stat.value}</p>
            </div>
          ))}
        </div>

        {/* Performance Chart */}
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                <Activity className="text-green-600" size={24} />
                Performance Overview
              </h2>
              <p className="text-gray-500 text-sm mt-1">Fund vs Benchmark comparison</p>
            </div>
            <div className="flex gap-2">
              {["1M", "3M", "6M", "1Y", "3Y", "5Y", "All"].map((period) => (
                <button
                  key={period}
                  onClick={() => setTimeframe(period)}
                  className={`px-3 py-1.5 rounded-lg text-sm font-medium transition ${
                    timeframe === period
                      ? "bg-green-600 text-white"
                      : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                  }`}
                >
                  {period}
                </button>
              ))}
            </div>
          </div>

          <ResponsiveContainer width="100%" height={350}>
            <AreaChart data={performanceData}>
              <defs>
                <linearGradient id="colorFund" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#16a34a" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#16a34a" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="month" stroke="#9ca3af" style={{ fontSize: "12px" }} />
              <YAxis stroke="#9ca3af" style={{ fontSize: "12px" }} />
              <Tooltip content={<CustomTooltip />} />
              <Area
                type="monotone"
                dataKey="value"
                stroke="#16a34a"
                strokeWidth={3}
                fillOpacity={1}
                fill="url(#colorFund)"
              />
              <Line
                type="monotone"
                dataKey="benchmark"
                stroke="#9ca3af"
                strokeWidth={2}
                strokeDasharray="5 5"
                dot={false}
              />
            </AreaChart>
          </ResponsiveContainer>

          <div className="flex items-center justify-center gap-6 mt-4 text-sm">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-green-600 rounded-full" />
              <span className="text-gray-600">Fund Performance</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-gray-400 rounded-full" />
              <span className="text-gray-600">Benchmark</span>
            </div>
          </div>
        </div>

        {/* Returns Comparison */}
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-sm border border-gray-200 p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-6">Returns Comparison</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={returnsComparison}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="period" stroke="#9ca3af" style={{ fontSize: "12px" }} />
              <YAxis stroke="#9ca3af" style={{ fontSize: "12px" }} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "white",
                  border: "1px solid #e5e7eb",
                  borderRadius: "8px",
                }}
              />
              <Bar dataKey="fund" fill="#16a34a" radius={[8, 8, 0, 0]} />
              <Bar dataKey="category" fill="#60a5fa" radius={[8, 8, 0, 0]} />
              <Bar dataKey="benchmark" fill="#94a3b8" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
          <div className="flex items-center justify-center gap-6 mt-4 text-sm">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-green-600 rounded-sm" />
              <span className="text-gray-600">This Fund</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-blue-400 rounded-sm" />
              <span className="text-gray-600">Category Avg</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-gray-400 rounded-sm" />
              <span className="text-gray-600">Benchmark</span>
            </div>
          </div>
        </div>

        {/* Two Column Layout */}
        <div className="grid lg:grid-cols-2 gap-6">
          {/* Investment Calculator */}
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
              <DollarSign className="text-green-600" size={24} />
              Investment Calculator
            </h2>

            <div className="flex gap-2 mb-6">
              <button
                onClick={() => setInvestmentType("monthly")}
                className={`flex-1 px-4 py-3 rounded-xl font-medium transition ${
                  investmentType === "monthly"
                    ? "bg-gradient-to-r from-green-600 to-green-700 text-white shadow-lg shadow-green-200"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                Monthly SIP
              </button>
              <button
                onClick={() => setInvestmentType("one-time")}
                className={`flex-1 px-4 py-3 rounded-xl font-medium transition ${
                  investmentType === "one-time"
                    ? "bg-gradient-to-r from-green-600 to-green-700 text-white shadow-lg shadow-green-200"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                One-time
              </button>
            </div>

            <div className="space-y-5">
              <div>
                <label className="block text-gray-700 text-sm font-medium mb-2">
                  {investmentType === "monthly" ? "Monthly Investment" : "Investment Amount"} (₹)
                </label>
                <input
                  type="number"
                  value={amount}
                  onChange={(e) => setAmount(Number(e.target.value))}
                  className="w-full border-2 border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:border-green-500 transition"
                />
              </div>
              <div>
                <label className="block text-gray-700 text-sm font-medium mb-2">
                  Investment Period (Years)
                </label>
                <input
                  type="range"
                  min="1"
                  max="30"
                  value={years}
                  onChange={(e) => setYears(Number(e.target.value))}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-green-600"
                />
                <div className="flex justify-between text-sm text-gray-500 mt-2">
                  <span>1 year</span>
                  <span className="font-semibold text-gray-900">{years} years</span>
                  <span>30 years</span>
                </div>
              </div>
              <div>
                <label className="block text-gray-700 text-sm font-medium mb-2">
                  Expected Return Rate (%)
                </label>
                <div className="px-4 py-3 bg-gray-50 rounded-xl border-2 border-gray-200">
                  <span className="text-gray-900 font-semibold">{expectedReturnRate}%</span>
                  <span className="text-gray-500 text-sm ml-2">per annum</span>
                </div>
              </div>
            </div>

            <div className="mt-6 p-5 bg-gradient-to-br from-green-50 to-green-100/50 rounded-xl border border-green-200">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Estimated Returns</h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Total Invested</span>
                  <span className="text-lg font-bold text-gray-900">
                    ₹{totalInvestment.toLocaleString()}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Expected Returns</span>
                  <span className="text-lg font-bold text-green-600">
                    ₹{gain.toLocaleString(undefined, { maximumFractionDigits: 0 })}
                  </span>
                </div>
                <div className="pt-3 border-t border-green-200">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-700 font-medium">Total Value</span>
                    <span className="text-2xl font-bold text-green-700">
                      ₹{maturity.toLocaleString(undefined, { maximumFractionDigits: 0 })}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Sector Allocation */}
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
              <PieChartIcon className="text-green-600" size={24} />
              Sector Allocation
            </h2>
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={sectorAllocation}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {sectorAllocation.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="space-y-2 mt-4">
              {sectorAllocation.map((sector, idx) => (
                <div key={idx} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: sector.color }}
                    />
                    <span className="text-sm text-gray-700">{sector.name}</span>
                  </div>
                  <span className="text-sm font-semibold text-gray-900">{sector.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Top Holdings */}
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-sm border border-gray-200 p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-6">Top Holdings</h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gradient-to-r from-gray-50 to-green-50/30 border-b-2 border-gray-200">
                <tr>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">
                    Rank
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">
                    Company
                  </th>
                  <th className="text-right py-3 px-4 text-sm font-semibold text-gray-700">
                    % of Assets
                  </th>
                  <th className="text-right py-3 px-4 text-sm font-semibold text-gray-700">
                    Sector
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {[
                  ["HDFC Bank", "9.4%", "Financial Services"],
                  ["Infosys", "8.1%", "Technology"],
                  ["ICICI Bank", "6.3%", "Financial Services"],
                  ["Reliance Industries", "5.8%", "Energy"],
                  ["TCS", "5.4%", "Technology"],
                  ["Bajaj Finance", "4.2%", "Financial Services"],
                  ["Bharti Airtel", "3.9%", "Telecom"],
                  ["Asian Paints", "3.5%", "Consumer Goods"],
                ].map(([name, percent, sector], i) => (
                  <tr key={i} className="hover:bg-green-50/30 transition">
                    <td className="py-3 px-4">
                      <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-gray-100 text-gray-700 text-xs font-semibold">
                        {i + 1}
                      </span>
                    </td>
                    <td className="py-3 px-4 font-medium text-gray-900">{name}</td>
                    <td className="py-3 px-4 text-right font-semibold text-green-600">
                      {percent}
                    </td>
                    <td className="py-3 px-4 text-right">
                      <span className="px-2 py-1 bg-gray-100 text-gray-700 rounded-md text-xs">
                        {sector}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Pros & Cons */}
        <div className="grid lg:grid-cols-2 gap-6">
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
              <CheckCircle className="text-green-600" size={24} />
              Strengths
            </h2>
            <div className="space-y-3">
              {[
                "Consistent long-term performance",
                "Low expense ratio (0.68%)",
                "Diversified portfolio across sectors",
                "Experienced fund management team",
                "Strong risk-adjusted returns",
              ].map((pro, idx) => (
                <div key={idx} className="flex items-start gap-3 p-3 bg-green-50 rounded-lg">
                  <CheckCircle className="text-green-600 flex-shrink-0 mt-0.5" size={18} />
                  <span className="text-gray-700">{pro}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
              <AlertCircle className="text-orange-600" size={24} />
              Considerations
            </h2>
            <div className="space-y-3">
              {[
                "Higher volatility during market corrections",
                "Not suitable for short-term investors",
                "Significant exposure to equity markets",
                "Moderately high risk profile",
              ].map((con, idx) => (
                <div key={idx} className="flex items-start gap-3 p-3 bg-orange-50 rounded-lg">
                  <AlertCircle className="text-orange-600 flex-shrink-0 mt-0.5" size={18} />
                  <span className="text-gray-700">{con}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Fund Details */}
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-sm border border-gray-200 p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-6">Fund Details</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { label: "Expense Ratio", value: fund.expenseRatio },
              { label: "Fund Size (AUM)", value: fund.fundSize },
              { label: "Minimum SIP", value: fund.minSIP },
              { label: "Minimum Lumpsum", value: fund.minLumpsum },
              { label: "Exit Load", value: fund.exitLoad },
              { label: "Launch Date", value: fund.launched },
            ].map((detail, idx) => (
              <div key={idx} className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                <p className="text-sm text-gray-600 mb-1">{detail.label}</p>
                <p className="text-base font-semibold text-gray-900">{detail.value}</p>
              </div>
            ))}
          </div>
        </div>

        {/* FAQs */}
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-sm border border-gray-200 p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
            <Info className="text-green-600" size={24} />
            Frequently Asked Questions
          </h2>
          <div className="space-y-3">
            {[
              {
                q: "Is this fund suitable for long-term investment?",
                a: "Yes, this fund has shown consistent long-term performance and is ideal for investors with a 5+ year investment horizon seeking capital appreciation.",
              },
              {
                q: "What is the minimum SIP amount?",
                a: "You can start a SIP with just ₹500 per month, making it accessible for all types of investors.",
              },
              {
                q: "How is this fund different from index funds?",
                a: "This is an actively managed flexi-cap fund that aims to generate alpha over the benchmark by selecting stocks across market capitalizations based on fundamental analysis.",
              },
              {
                q: "What are the tax implications?",
                a: "As an equity fund, long-term capital gains (holding > 1 year) above ₹1 lakh are taxed at 10%. Short-term gains are taxed at 15%.",
              },
            ].map((faq, idx) => (
              <details
                key={idx}
                className="group border border-gray-200 rounded-xl p-4 hover:border-green-300 transition"
              >
                <summary className="font-semibold text-gray-900 cursor-pointer flex items-center justify-between">
                  {faq.q}
                  <Info size={18} className="text-gray-400 group-open:text-green-600 transition" />
                </summary>
                <p className="text-gray-600 mt-3 leading-relaxed">{faq.a}</p>
              </details>
            ))}
          </div>
        </div>

        {/* Disclaimer */}
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-5">
          <div className="flex gap-3">
            <AlertCircle className="text-amber-600 flex-shrink-0" size={20} />
            <div>
              <p className="text-sm text-gray-700 leading-relaxed">
                <span className="font-semibold">Disclaimer:</span> Past performance is not
                indicative of future returns. Please read all scheme-related documents carefully
                before investing. Mutual fund investments are subject to market risks.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}