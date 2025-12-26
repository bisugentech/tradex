// app/dashboard/stocks/[stockName]/page.js
"use client";
export const dynamic = "force-dynamic";

import { useParams } from "next/navigation";
import { useState } from "react";
import { Bell, Bookmark, Settings, TrendingUp, TrendingDown, Info, ArrowUpRight, ArrowDownRight, Building2, Users, Calendar, DollarSign, Activity, PieChart as PieChartIcon } from "lucide-react";
import { Line, Pie, Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Tooltip,
  Legend,
  Filler,
  ArcElement,
  BarElement,
} from "chart.js";

ChartJS.register(LineElement, CategoryScale, LinearScale, PointElement, Tooltip, Legend, Filler, ArcElement, BarElement);

export default function StockDetailPage() {
  const { stockName } = useParams();
  const [selectedPeriod, setSelectedPeriod] = useState("1D");
  const [orderType, setOrderType] = useState("BUY");
  const [deliveryType, setDeliveryType] = useState("Delivery");
  const [quantity, setQuantity] = useState("");
  const [price, setPrice] = useState("678.95");
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [activeTab, setActiveTab] = useState("overview");

  // mock stock data
  const stockData = {
    name: stockName?.replace("-", " "),
    ticker: stockName?.toUpperCase(),
    price: "₹678.95",
    change: "-2.15",
    changePercent: "0.32",
    isPositive: false,
    high: "685.50",
    low: "675.20",
    open: "680.00",
    prevClose: "681.10",
    volume: "2.5M",
    avgVolume: "3.1M",
    marketCap: "₹45,678 Cr",
    peRatio: "24.5",
    eps: "₹27.71",
    divYield: "1.85%",
    week52High: "₹745.00",
    week52Low: "₹520.30",
    beta: "1.15",
    sector: "Technology",
    industry: "Software Services",
  };

  const companyInfo = {
    ceo: "Rajesh Kumar",
    employees: "15,000+",
    founded: "1995",
    headquarters: "Mumbai, India",
    website: "www.example.com",
  };

  const fundamentals = [
    { label: "P/E Ratio", value: stockData.peRatio, change: "+2.3%" },
    { label: "EPS", value: stockData.eps, change: "+5.1%" },
    { label: "Div Yield", value: stockData.divYield, change: "-0.2%" },
    { label: "Market Cap", value: stockData.marketCap, change: "+1.8%" },
    { label: "Beta", value: stockData.beta, change: "+0.05" },
    { label: "52W High", value: stockData.week52High, change: "-8.9%" },
  ];

  const newsData = [
    { title: "Company announces Q4 earnings beat expectations", time: "2h ago", sentiment: "positive" },
    { title: "New product launch scheduled for next month", time: "5h ago", sentiment: "positive" },
    { title: "Analyst upgrades rating to 'Buy'", time: "1d ago", sentiment: "positive" },
    { title: "Market volatility affects tech stocks", time: "2d ago", sentiment: "neutral" },
  ];

  const shareholdingData = {
    labels: ["Promoters", "FII", "DII", "Retail", "Others"],
    datasets: [
      {
        data: [48.5, 22.3, 15.7, 10.2, 3.3],
        backgroundColor: [
          "#3b82f6",
          "#10b981",
          "#f59e0b",
          "#8b5cf6",
          "#6b7280",
        ],
        borderWidth: 0,
      },
    ],
  };

  const quarterlyRevenueData = {
    labels: ["Q1 FY24", "Q2 FY24", "Q3 FY24", "Q4 FY24"],
    datasets: [
      {
        label: "Revenue (Cr)",
        data: [1250, 1380, 1420, 1550],
        backgroundColor: "#10b981",
        borderRadius: 8,
      },
      {
        label: "Profit (Cr)",
        data: [280, 310, 295, 340],
        backgroundColor: "#3b82f6",
        borderRadius: 8,
      },
    ],
  };

  const pieChartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: "bottom",
        labels: {
          padding: 15,
          usePointStyle: true,
          font: { size: 12 },
        },
      },
      tooltip: {
        callbacks: {
          label: function(context) {
            return context.label + ": " + context.parsed + "%";
          },
        },
      },
    },
  };

  const barChartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: true,
        position: "top",
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        grid: { color: "rgba(0, 0, 0, 0.05)" },
      },
      x: {
        grid: { display: false },
      },
    },
  };

  const chartData = {
    labels: ["9:15", "10:00", "11:00", "12:00", "13:00", "14:00", "15:30"],
    datasets: [
      {
        label: "Price",
        data: [675, 680, 685, 682, 678, 680, 678],
        borderColor: stockData.isPositive ? "#10b981" : "#ef4444",
        backgroundColor: stockData.isPositive 
          ? "rgba(16, 185, 129, 0.1)" 
          : "rgba(239, 68, 68, 0.1)",
        borderWidth: 2.5,
        fill: true,
        tension: 0.4,
        pointRadius: 0,
        pointHoverRadius: 6,
        pointHoverBackgroundColor: stockData.isPositive ? "#10b981" : "#ef4444",
        pointHoverBorderColor: "#fff",
        pointHoverBorderWidth: 2,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    interaction: {
      mode: 'index',
      intersect: false,
    },
    plugins: { 
      legend: { display: false },
      tooltip: {
        backgroundColor: 'rgba(0, 0, 0, 0.8)',
        padding: 12,
        titleColor: '#fff',
        bodyColor: '#fff',
        borderColor: 'rgba(255, 255, 255, 0.1)',
        borderWidth: 1,
        displayColors: false,
        callbacks: {
          label: function(context) {
            return '₹' + context.parsed.y.toFixed(2);
          }
        }
      }
    },
    scales: { 
      x: { 
        display: true,
        grid: { display: false },
        ticks: { color: '#6b7280' }
      }, 
      y: { 
        display: true,
        grid: { 
          color: 'rgba(0, 0, 0, 0.05)',
          drawBorder: false,
        },
        ticks: { 
          color: '#6b7280',
          callback: function(value) {
            return '₹' + value;
          }
        },
        border: { display: false }
      } 
    },
  };

  const calculateTotal = () => {
    const qty = parseFloat(quantity) || 0;
    const prc = parseFloat(price) || 0;
    return (qty * prc).toFixed(2);
  };

  return (
    <div className="flex flex-col lg:flex-row p-4 lg:p-6 gap-4 lg:gap-6 min-h-screen bg-gray-50">
      {/* Left section (chart + info) */}
      <div className="flex-1 space-y-4">
        {/* Main Chart Card */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 lg:p-6">
          {/* Header */}
          <div className="flex items-start gap-3 mb-6">
            <div className="bg-gradient-to-br from-gray-100 to-gray-200 rounded-xl w-14 h-14 flex items-center justify-center flex-shrink-0">
              <span className="text-2xl font-bold text-gray-700">
                {stockName?.[0]?.toUpperCase()}
              </span>
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <h1 className="text-2xl lg:text-3xl font-bold capitalize text-gray-900 truncate">
                  {stockData.name}
                </h1>
                <span className="text-sm text-gray-500 font-medium">{stockData.ticker}</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-gray-500 mt-1">
                <span>{stockData.sector}</span>
                <span>•</span>
                <span>{stockData.industry}</span>
              </div>
              <div className="flex items-baseline gap-3 mt-2">
                <p className="text-2xl lg:text-3xl font-semibold text-gray-900">
                  {stockData.price}
                </p>
                <div className={`flex items-center gap-1 ${stockData.isPositive ? 'text-green-600' : 'text-red-600'}`}>
                  {stockData.isPositive ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
                  <span className="font-medium">
                    {stockData.change} ({stockData.changePercent}%)
                  </span>
                </div>
              </div>
            </div>
            <div className="flex gap-1 flex-shrink-0">
              <button 
                className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
                title="Set Alert"
              >
                <Bell className="w-5 h-5 text-gray-600" />
              </button>
              <button 
                onClick={() => setIsBookmarked(!isBookmarked)}
                className={`p-2 rounded-lg transition-colors ${
                  isBookmarked ? 'bg-green-50 text-green-600' : 'hover:bg-gray-100 text-gray-600'
                }`}
                title="Bookmark"
              >
                <Bookmark className={`w-5 h-5 ${isBookmarked ? 'fill-current' : ''}`} />
              </button>
              <button 
                className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
                title="Settings"
              >
                <Settings className="w-5 h-5 text-gray-600" />
              </button>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6 p-4 bg-gray-50 rounded-xl">
            <div>
              <p className="text-xs text-gray-500 mb-1">Open</p>
              <p className="font-semibold text-gray-900">{stockData.open}</p>
            </div>
            <div>
              <p className="text-xs text-gray-500 mb-1">High</p>
              <p className="font-semibold text-green-600">{stockData.high}</p>
            </div>
            <div>
              <p className="text-xs text-gray-500 mb-1">Low</p>
              <p className="font-semibold text-red-600">{stockData.low}</p>
            </div>
            <div>
              <p className="text-xs text-gray-500 mb-1">Prev Close</p>
              <p className="font-semibold text-gray-900">{stockData.prevClose}</p>
            </div>
            <div>
              <p className="text-xs text-gray-500 mb-1">Volume</p>
              <p className="font-semibold text-gray-900">{stockData.volume}</p>
            </div>
            <div>
              <p className="text-xs text-gray-500 mb-1">Avg Volume</p>
              <p className="font-semibold text-gray-900">{stockData.avgVolume}</p>
            </div>
            <div className="col-span-2">
              <p className="text-xs text-gray-500 mb-1">Market Cap</p>
              <p className="font-semibold text-gray-900">{stockData.marketCap}</p>
            </div>
          </div>

          {/* Chart */}
          <div className="h-64 lg:h-80 mb-6">
            <Line data={chartData} options={chartOptions} />
          </div>

          {/* Period Selector */}
          <div className="flex flex-wrap justify-center gap-2">
            {["1D", "1W", "1M", "3M", "6M", "1Y", "3Y", "5Y"].map((period) => (
              <button
                key={period}
                onClick={() => setSelectedPeriod(period)}
                className={`px-4 py-2 rounded-lg font-medium transition-all ${
                  period === selectedPeriod
                    ? "bg-gray-900 text-white shadow-md"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                {period}
              </button>
            ))}
          </div>
        </div>

        {/* Tabs Navigation */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="flex border-b border-gray-200 overflow-x-auto">
            {["overview", "fundamentals", "news", "financials"].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-6 py-3 font-medium capitalize whitespace-nowrap transition-colors ${
                  activeTab === tab
                    ? "text-gray-900 border-b-2 border-gray-900"
                    : "text-gray-600 hover:text-gray-900"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="p-6">
            {/* Overview Tab */}
            {activeTab === "overview" && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                    <Building2 className="w-5 h-5" />
                    Company Information
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                      <Users className="w-5 h-5 text-gray-600" />
                      <div>
                        <p className="text-xs text-gray-500">CEO</p>
                        <p className="font-medium">{companyInfo.ceo}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                      <Users className="w-5 h-5 text-gray-600" />
                      <div>
                        <p className="text-xs text-gray-500">Employees</p>
                        <p className="font-medium">{companyInfo.employees}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                      <Calendar className="w-5 h-5 text-gray-600" />
                      <div>
                        <p className="text-xs text-gray-500">Founded</p>
                        <p className="font-medium">{companyInfo.founded}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                      <Building2 className="w-5 h-5 text-gray-600" />
                      <div>
                        <p className="text-xs text-gray-500">Headquarters</p>
                        <p className="font-medium">{companyInfo.headquarters}</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                    <PieChartIcon className="w-5 h-5" />
                    Shareholding Pattern
                  </h3>
                  <div className="h-80">
                    <Pie data={shareholdingData} options={pieChartOptions} />
                  </div>
                </div>
              </div>
            )}

            {/* Fundamentals Tab */}
            {activeTab === "fundamentals" && (
              <div className="space-y-4">
                <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                  <Activity className="w-5 h-5" />
                  Key Metrics
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {fundamentals.map((item, idx) => (
                    <div key={idx} className="p-4 bg-gray-50 rounded-xl">
                      <p className="text-sm text-gray-600 mb-1">{item.label}</p>
                      <div className="flex items-baseline justify-between">
                        <p className="text-2xl font-bold text-gray-900">{item.value}</p>
                        <span className={`text-sm font-medium ${
                          item.change.startsWith('+') ? 'text-green-600' : 'text-red-600'
                        }`}>
                          {item.change}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-8">
                  <h3 className="text-lg font-semibold mb-4">Performance Metrics</h3>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="p-4 border border-gray-200 rounded-xl">
                      <p className="text-xs text-gray-500 mb-2">ROE</p>
                      <p className="text-xl font-bold text-gray-900">18.5%</p>
                    </div>
                    <div className="p-4 border border-gray-200 rounded-xl">
                      <p className="text-xs text-gray-500 mb-2">ROA</p>
                      <p className="text-xl font-bold text-gray-900">12.3%</p>
                    </div>
                    <div className="p-4 border border-gray-200 rounded-xl">
                      <p className="text-xs text-gray-500 mb-2">Debt/Equity</p>
                      <p className="text-xl font-bold text-gray-900">0.45</p>
                    </div>
                    <div className="p-4 border border-gray-200 rounded-xl">
                      <p className="text-xs text-gray-500 mb-2">Current Ratio</p>
                      <p className="text-xl font-bold text-gray-900">2.1</p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* News Tab */}
            {activeTab === "news" && (
              <div className="space-y-3">
                <h3 className="text-lg font-semibold mb-4">Latest News & Updates</h3>
                {newsData.map((news, idx) => (
                  <div key={idx} className="p-4 border border-gray-200 rounded-xl hover:border-gray-300 transition-colors cursor-pointer">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1">
                        <h4 className="font-medium text-gray-900 mb-1">{news.title}</h4>
                        <p className="text-sm text-gray-500">{news.time}</p>
                      </div>
                      <div className={`p-2 rounded-lg ${
                        news.sentiment === 'positive' ? 'bg-green-50' :
                        news.sentiment === 'negative' ? 'bg-red-50' : 'bg-gray-50'
                      }`}>
                        {news.sentiment === 'positive' ? (
                          <ArrowUpRight className="w-4 h-4 text-green-600" />
                        ) : news.sentiment === 'negative' ? (
                          <ArrowDownRight className="w-4 h-4 text-red-600" />
                        ) : (
                          <Activity className="w-4 h-4 text-gray-600" />
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Financials Tab */}
            {activeTab === "financials" && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                    <DollarSign className="w-5 h-5" />
                    Quarterly Performance
                  </h3>
                  <div className="h-80">
                    <Bar data={quarterlyRevenueData} options={barChartOptions} />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
                  <div className="p-4 bg-blue-50 rounded-xl">
                    <p className="text-sm text-blue-600 mb-1">Total Revenue</p>
                    <p className="text-2xl font-bold text-blue-900">₹5,600 Cr</p>
                    <p className="text-sm text-blue-600 mt-1">+12.3% YoY</p>
                  </div>
                  <div className="p-4 bg-green-50 rounded-xl">
                    <p className="text-sm text-green-600 mb-1">Net Profit</p>
                    <p className="text-2xl font-bold text-green-900">₹1,225 Cr</p>
                    <p className="text-sm text-green-600 mt-1">+8.7% YoY</p>
                  </div>
                  <div className="p-4 bg-purple-50 rounded-xl">
                    <p className="text-sm text-purple-600 mb-1">Profit Margin</p>
                    <p className="text-2xl font-bold text-purple-900">21.9%</p>
                    <p className="text-sm text-purple-600 mt-1">-0.5% YoY</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Right section (Buy/Sell panel) */}
      <div className="w-full lg:w-[380px] bg-white rounded-2xl shadow-sm border border-gray-100 p-6 h-fit lg:sticky lg:top-6">
        {/* Buy/Sell Toggle */}
        <div className="flex gap-2 mb-6 bg-gray-100 p-1 rounded-lg">
          <button
            onClick={() => setOrderType("BUY")}
            className={`flex-1 py-2.5 rounded-md font-semibold transition-all ${
              orderType === "BUY"
                ? "bg-green-600 text-white shadow-md"
                : "text-gray-600 hover:text-gray-900"
            }`}
          >
            BUY
          </button>
          <button
            onClick={() => setOrderType("SELL")}
            className={`flex-1 py-2.5 rounded-md font-semibold transition-all ${
              orderType === "SELL"
                ? "bg-red-600 text-white shadow-md"
                : "text-gray-600 hover:text-gray-900"
            }`}
          >
            SELL
          </button>
        </div>

        <div className="space-y-4">
          {/* Order Type */}
          <div className="flex gap-2">
            {["Delivery", "Intraday", "MTF"].map((type) => (
              <button
                key={type}
                onClick={() => setDeliveryType(type)}
                className={`flex-1 px-3 py-2 rounded-lg font-medium transition-all ${
                  deliveryType === type
                    ? "bg-gray-900 text-white"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                {type}
              </button>
            ))}
          </div>

          {/* Quantity Input */}
          <div>
            <label className="flex items-center gap-1 text-sm font-medium text-gray-700 mb-2">
              Quantity (NSE)
              <Info className="w-3.5 h-3.5 text-gray-400" />
            </label>
            <input
              type="number"
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
              placeholder="0"
              className="w-full border-2 border-gray-200 rounded-lg px-4 py-3 focus:border-gray-900 focus:outline-none transition-colors text-lg"
            />
          </div>

          {/* Price Input */}
          <div>
            <label className="flex items-center gap-1 text-sm font-medium text-gray-700 mb-2">
              Price (Limit)
              <Info className="w-3.5 h-3.5 text-gray-400" />
            </label>
            <input
              type="number"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              placeholder="678.95"
              className="w-full border-2 border-gray-200 rounded-lg px-4 py-3 focus:border-gray-900 focus:outline-none transition-colors text-lg"
            />
          </div>

          {/* Balance Info */}
          <div className="flex justify-between items-center p-4 bg-gray-50 rounded-lg">
            <div>
              <p className="text-xs text-gray-500">Available Balance</p>
              <p className="font-semibold text-gray-900">₹0.00</p>
            </div>
            <div className="text-right">
              <p className="text-xs text-gray-500">Approx Required</p>
              <p className="font-semibold text-gray-900">₹{calculateTotal()}</p>
            </div>
          </div>

          {/* Action Button */}
          <button
            className={`w-full py-3.5 rounded-lg font-semibold text-white transition-all shadow-md hover:shadow-lg ${
              orderType === "BUY"
                ? "bg-green-600 hover:bg-green-700"
                : "bg-red-600 hover:bg-red-700"
            }`}
          >
            {orderType === "BUY" ? "Buy" : "Sell"} {stockData.name}
          </button>

          {/* Quick Stats */}
          <div className="mt-6 pt-6 border-t border-gray-200 space-y-3">
            <h4 className="font-semibold text-gray-900 text-sm">Quick Stats</h4>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">52W Range</span>
                <span className="font-medium text-gray-900">
                  {stockData.week52Low} - {stockData.week52High}
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">P/E Ratio</span>
                <span className="font-medium text-gray-900">{stockData.peRatio}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Div Yield</span>
                <span className="font-medium text-gray-900">{stockData.divYield}</span>
              </div>
            </div>
          </div>

          {/* Disclaimer */}
          <p className="text-xs text-gray-500 text-center mt-4">
            Markets are subject to risk. Trade responsibly.
          </p>
        </div>
      </div>
    </div>
  );
}