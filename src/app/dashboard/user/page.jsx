"use client";
import Image from "next/image";
import { useState } from "react";
import { 
  Edit2, LogOut, Settings, Shield, Bell, CreditCard, 
  TrendingUp, Wallet, FileText, Download, Upload, 
  CheckCircle, AlertCircle, Clock, Eye, EyeOff,
  Calendar, Phone, Mail, MapPin, User, Building2,
  ArrowUpRight, ArrowDownRight, Activity, PieChart,
  Lock, Smartphone, Globe, HelpCircle,
  DollarSign
} from "lucide-react";
import { Line, Doughnut } from "react-chartjs-2";
import {
  Chart as ChartJS,
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Tooltip,
  Legend,
  ArcElement,
  Filler,
} from "chart.js";

ChartJS.register(LineElement, CategoryScale, LinearScale, PointElement, Tooltip, Legend, ArcElement, Filler);

export default function UserPage() {
  const [editing, setEditing] = useState(false);
  const [activeTab, setActiveTab] = useState("overview");
  const [showBalance, setShowBalance] = useState(true);

  // Portfolio data
  const portfolioData = {
    totalValue: "2,45,000",
    invested: "1,80,000",
    returns: "65,000",
    returnPercent: "36.11",
    availableBalance: "12,580",
    todayPnL: "+2,450",
    todayPnLPercent: "+1.02",
  };

  // Holdings distribution
  const holdingsData = {
    labels: ["Equity", "Mutual Funds", "Bonds", "ETFs", "Others"],
    datasets: [{
      data: [45, 25, 15, 10, 5],
      backgroundColor: ["#3b82f6", "#10b981", "#f59e0b", "#8b5cf6", "#6b7280"],
      borderWidth: 0,
    }],
  };

  // Portfolio performance chart
  const performanceData = {
    labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
    datasets: [{
      label: "Portfolio Value",
      data: [180000, 195000, 210000, 225000, 235000, 245000],
      borderColor: "#10b981",
      backgroundColor: "rgba(16, 185, 129, 0.1)",
      borderWidth: 2.5,
      fill: true,
      tension: 0.4,
      pointRadius: 0,
      pointHoverRadius: 6,
    }],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: 'rgba(0, 0, 0, 0.8)',
        padding: 12,
        callbacks: {
          label: (context) => '₹' + context.parsed.y.toLocaleString(),
        },
      },
    },
    scales: {
      x: { 
        grid: { display: false },
        ticks: { color: '#6b7280' }
      },
      y: { 
        grid: { color: 'rgba(0, 0, 0, 0.05)' },
        ticks: { 
          color: '#6b7280',
          callback: (value) => '₹' + (value/1000) + 'K',
        },
      },
    },
  };

  const doughnutOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom',
        labels: {
          padding: 15,
          usePointStyle: true,
          font: { size: 12 },
        },
      },
    },
  };

  // Recent transactions
  const recentTransactions = [
    { type: "BUY", stock: "Reliance Industries", qty: 10, price: "2,450", date: "Oct 25, 2025", status: "completed" },
    { type: "SELL", stock: "TCS", qty: 5, price: "3,680", date: "Oct 24, 2025", status: "completed" },
    { type: "BUY", stock: "HDFC Bank", qty: 15, price: "1,620", date: "Oct 23, 2025", status: "completed" },
    { type: "DIVIDEND", stock: "Infosys", qty: 20, price: "850", date: "Oct 20, 2025", status: "credited" },
  ];

  // Active SIPs
  const activeSIPs = [
    { fund: "HDFC Flexi Cap Fund", amount: "5,000", frequency: "Monthly", nextDate: "Nov 5, 2025" },
    { fund: "SBI Blue Chip Fund", amount: "3,000", frequency: "Monthly", nextDate: "Nov 10, 2025" },
    { fund: "ICICI Prudential Fund", amount: "2,000", frequency: "Monthly", nextDate: "Nov 15, 2025" },
  ];

  return (
    <div className="p-4 lg:p-8 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header Section */}
        <div className="bg-gradient-to-r from-gray-900 to-gray-800 rounded-2xl shadow-lg p-6 lg:p-8 text-white">
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div className="flex items-center gap-6">
              <div className="relative">
                <Image
                  src="/profile.png"
                  alt="User Profile"
                  width={100}
                  height={100}
                  className="rounded-full border-4 border-white shadow-xl"
                />
                <div className="absolute -bottom-1 -right-1 bg-green-500 w-6 h-6 rounded-full border-4 border-gray-900"></div>
              </div>
              <div>
                <h1 className="text-3xl font-bold">John Doe</h1>
                <p className="text-gray-300 flex items-center gap-2 mt-1">
                  <Mail className="w-4 h-4" /> johndoe@example.com
                </p>
                <p className="text-gray-300 flex items-center gap-2 mt-1">
                  <Phone className="w-4 h-4" /> +91 98765 43210
                </p>
                <div className="flex items-center gap-4 mt-3">
                  <span className="px-3 py-1 bg-green-500/20 text-green-300 rounded-full text-xs font-medium flex items-center gap-1">
                    <CheckCircle className="w-3 h-3" /> KYC Verified
                  </span>
                  <span className="px-3 py-1 bg-blue-500/20 text-blue-300 rounded-full text-xs font-medium">
                    Premium Member
                  </span>
                </div>
              </div>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => setEditing(!editing)}
                className="flex items-center gap-2 px-4 py-2 bg-white text-gray-900 rounded-lg hover:bg-gray-100 transition font-medium"
              >
                <Edit2 size={18} /> Edit Profile
              </button>
              <button className="p-2 bg-white/10 rounded-lg hover:bg-white/20 transition">
                <Settings size={20} />
              </button>
            </div>
          </div>
        </div>

        {/* Portfolio Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <div className="flex items-center justify-between mb-2">
              <p className="text-gray-600 text-sm font-medium">Total Portfolio Value</p>
              <button onClick={() => setShowBalance(!showBalance)}>
                {showBalance ? <Eye className="w-4 h-4 text-gray-400" /> : <EyeOff className="w-4 h-4 text-gray-400" />}
              </button>
            </div>
            <p className="text-3xl font-bold text-gray-900">
              {showBalance ? `₹${portfolioData.totalValue}` : "••••••"}
            </p>
            <div className="flex items-center gap-1 mt-2 text-green-600">
              <TrendingUp className="w-4 h-4" />
              <span className="text-sm font-medium">+5.3% this month</span>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <div className="flex items-center justify-between mb-2">
              <p className="text-gray-600 text-sm font-medium">Total Returns</p>
              <ArrowUpRight className="w-5 h-5 text-green-600" />
            </div>
            <p className="text-3xl font-bold text-green-600">
              {showBalance ? `₹${portfolioData.returns}` : "••••••"}
            </p>
            <p className="text-sm text-gray-500 mt-2">
              {portfolioData.returnPercent}% overall gain
            </p>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <div className="flex items-center justify-between mb-2">
              <p className="text-gray-600 text-sm font-medium">Today's P&L</p>
              <Activity className="w-5 h-5 text-blue-600" />
            </div>
            <p className="text-3xl font-bold text-gray-900">
              {showBalance ? portfolioData.todayPnL : "••••••"}
            </p>
            <p className="text-sm text-green-600 mt-2">
              {portfolioData.todayPnLPercent}
            </p>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <div className="flex items-center justify-between mb-2">
              <p className="text-gray-600 text-sm font-medium">Available Balance</p>
              <Wallet className="w-5 h-5 text-purple-600" />
            </div>
            <p className="text-3xl font-bold text-gray-900">
              {showBalance ? `₹${portfolioData.availableBalance}` : "••••••"}
            </p>
            <button className="text-sm text-blue-600 mt-2 hover:underline">
              Add Funds
            </button>
          </div>
        </div>

        {/* Tabs Navigation */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="flex border-b border-gray-200 overflow-x-auto">
            {[
              { id: "overview", label: "Overview", icon: Activity },
              { id: "portfolio", label: "Portfolio", icon: PieChart },
              { id: "transactions", label: "Transactions", icon: FileText },
              { id: "profile", label: "Profile", icon: User },
              { id: "security", label: "Security", icon: Shield },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-6 py-4 font-medium whitespace-nowrap transition-colors ${
                  activeTab === tab.id
                    ? "text-gray-900 border-b-2 border-gray-900 bg-gray-50"
                    : "text-gray-600 hover:text-gray-900 hover:bg-gray-50"
                }`}
              >
                <tab.icon className="w-4 h-4" />
                {tab.label}
              </button>
            ))}
          </div>

          <div className="p-6">
            {/* Overview Tab */}
            {activeTab === "overview" && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {/* Portfolio Performance Chart */}
                  <div>
                    <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                      <TrendingUp className="w-5 h-5 text-green-600" />
                      Portfolio Performance
                    </h3>
                    <div className="h-64 bg-gray-50 rounded-xl p-4">
                      <Line data={performanceData} options={chartOptions} />
                    </div>
                  </div>

                  {/* Holdings Distribution */}
                  <div>
                    <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                      <PieChart className="w-5 h-5 text-blue-600" />
                      Asset Allocation
                    </h3>
                    <div className="h-64 bg-gray-50 rounded-xl p-4">
                      <Doughnut data={holdingsData} options={doughnutOptions} />
                    </div>
                  </div>
                </div>

                {/* Quick Stats */}
                <div>
                  <h3 className="text-lg font-semibold mb-4">Investment Summary</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="p-4 bg-blue-50 rounded-xl border border-blue-100">
                      <p className="text-sm text-blue-600 mb-1">Total Invested</p>
                      <p className="text-2xl font-bold text-blue-900">₹{portfolioData.invested}</p>
                    </div>
                    <div className="p-4 bg-green-50 rounded-xl border border-green-100">
                      <p className="text-sm text-green-600 mb-1">Active SIPs</p>
                      <p className="text-2xl font-bold text-green-900">3 Plans</p>
                    </div>
                    <div className="p-4 bg-purple-50 rounded-xl border border-purple-100">
                      <p className="text-sm text-purple-600 mb-1">Total Stocks</p>
                      <p className="text-2xl font-bold text-purple-900">24 Holdings</p>
                    </div>
                  </div>
                </div>

                {/* Active SIPs */}
                <div>
                  <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                    <Calendar className="w-5 h-5" />
                    Active SIPs
                  </h3>
                  <div className="space-y-3">
                    {activeSIPs.map((sip, idx) => (
                      <div key={idx} className="p-4 bg-gray-50 rounded-xl border border-gray-200 flex items-center justify-between">
                        <div>
                          <p className="font-semibold text-gray-900">{sip.fund}</p>
                          <p className="text-sm text-gray-600 mt-1">
                            ₹{sip.amount} • {sip.frequency}
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="text-sm text-gray-500">Next Payment</p>
                          <p className="text-sm font-medium text-gray-900">{sip.nextDate}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Portfolio Tab */}
            {activeTab === "portfolio" && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold">Holdings Overview</h3>
                  <button className="px-4 py-2 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition flex items-center gap-2">
                    <Download className="w-4 h-4" />
                    Export Portfolio
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-5 bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl border border-blue-200">
                    <div className="flex items-center justify-between mb-4">
                      <h4 className="font-semibold text-blue-900">Equity Holdings</h4>
                      <span className="text-2xl font-bold text-blue-900">45%</span>
                    </div>
                    <p className="text-sm text-blue-700">₹1,10,250 invested</p>
                    <p className="text-sm text-green-600 font-medium mt-1">+₹28,450 returns</p>
                  </div>

                  <div className="p-5 bg-gradient-to-br from-green-50 to-green-100 rounded-xl border border-green-200">
                    <div className="flex items-center justify-between mb-4">
                      <h4 className="font-semibold text-green-900">Mutual Funds</h4>
                      <span className="text-2xl font-bold text-green-900">25%</span>
                    </div>
                    <p className="text-sm text-green-700">₹61,250 invested</p>
                    <p className="text-sm text-green-600 font-medium mt-1">+₹15,320 returns</p>
                  </div>

                  <div className="p-5 bg-gradient-to-br from-amber-50 to-amber-100 rounded-xl border border-amber-200">
                    <div className="flex items-center justify-between mb-4">
                      <h4 className="font-semibold text-amber-900">Bonds</h4>
                      <span className="text-2xl font-bold text-amber-900">15%</span>
                    </div>
                    <p className="text-sm text-amber-700">₹36,750 invested</p>
                    <p className="text-sm text-green-600 font-medium mt-1">+₹4,850 returns</p>
                  </div>

                  <div className="p-5 bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl border border-purple-200">
                    <div className="flex items-center justify-between mb-4">
                      <h4 className="font-semibold text-purple-900">ETFs & Others</h4>
                      <span className="text-2xl font-bold text-purple-900">15%</span>
                    </div>
                    <p className="text-sm text-purple-700">₹36,750 invested</p>
                    <p className="text-sm text-green-600 font-medium mt-1">+₹5,680 returns</p>
                  </div>
                </div>
              </div>
            )}

            {/* Transactions Tab */}
            {activeTab === "transactions" && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold">Recent Transactions</h3>
                  <button className="text-sm text-blue-600 hover:underline">View All</button>
                </div>

                <div className="space-y-3">
                  {recentTransactions.map((txn, idx) => (
                    <div key={idx} className="p-4 bg-gray-50 rounded-xl border border-gray-200 flex items-center justify-between hover:border-gray-300 transition">
                      <div className="flex items-center gap-4">
                        <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                          txn.type === 'BUY' ? 'bg-green-100 text-green-600' :
                          txn.type === 'SELL' ? 'bg-red-100 text-red-600' :
                          'bg-blue-100 text-blue-600'
                        }`}>
                          {txn.type === 'BUY' ? <ArrowUpRight className="w-5 h-5" /> :
                           txn.type === 'SELL' ? <ArrowDownRight className="w-5 h-5" /> :
                           <DollarSign className="w-5 h-5" />}
                        </div>
                        <div>
                          <p className="font-semibold text-gray-900">{txn.stock}</p>
                          <p className="text-sm text-gray-600">
                            {txn.type} • {txn.qty} qty @ ₹{txn.price}
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-medium text-gray-900">{txn.date}</p>
                        <span className="inline-flex items-center gap-1 text-xs text-green-600 mt-1">
                          <CheckCircle className="w-3 h-3" />
                          {txn.status}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Profile Tab */}
            {activeTab === "profile" && (
              <div className="space-y-6">
                {/* Personal Information */}
                <div>
                  <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                    <User className="w-5 h-5" />
                    Personal Information
                  </h3>
                  <div className="grid sm:grid-cols-2 gap-6">
                    <div className="p-4 bg-gray-50 rounded-xl">
                      <p className="text-xs text-gray-500 mb-1 flex items-center gap-1">
                        <User className="w-3 h-3" /> Full Name
                      </p>
                      <p className="font-semibold text-gray-900">John Doe</p>
                    </div>
                    <div className="p-4 bg-gray-50 rounded-xl">
                      <p className="text-xs text-gray-500 mb-1 flex items-center gap-1">
                        <Mail className="w-3 h-3" /> Email Address
                      </p>
                      <p className="font-semibold text-gray-900">johndoe@example.com</p>
                    </div>
                    <div className="p-4 bg-gray-50 rounded-xl">
                      <p className="text-xs text-gray-500 mb-1 flex items-center gap-1">
                        <Phone className="w-3 h-3" /> Mobile Number
                      </p>
                      <p className="font-semibold text-gray-900">+91 98765 43210</p>
                    </div>
                    <div className="p-4 bg-gray-50 rounded-xl">
                      <p className="text-xs text-gray-500 mb-1 flex items-center gap-1">
                        <CreditCard className="w-3 h-3" /> PAN
                      </p>
                      <p className="font-semibold text-gray-900">ABCDE1234F</p>
                    </div>
                    <div className="p-4 bg-gray-50 rounded-xl">
                      <p className="text-xs text-gray-500 mb-1 flex items-center gap-1">
                        <Calendar className="w-3 h-3" /> Date of Birth
                      </p>
                      <p className="font-semibold text-gray-900">15 Jan 1990</p>
                    </div>
                    <div className="p-4 bg-gray-50 rounded-xl">
                      <p className="text-xs text-gray-500 mb-1 flex items-center gap-1">
                        <MapPin className="w-3 h-3" /> City
                      </p>
                      <p className="font-semibold text-gray-900">Mumbai, Maharashtra</p>
                    </div>
                  </div>
                </div>

                {/* Bank Details */}
                <div>
                  <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                    <Building2 className="w-5 h-5" />
                    Bank & KYC Details
                  </h3>
                  <div className="grid sm:grid-cols-2 gap-6">
                    <div className="p-4 bg-gray-50 rounded-xl">
                      <p className="text-xs text-gray-500 mb-1">Bank Name</p>
                      <p className="font-semibold text-gray-900">HDFC Bank</p>
                    </div>
                    <div className="p-4 bg-gray-50 rounded-xl">
                      <p className="text-xs text-gray-500 mb-1">Account Number</p>
                      <p className="font-semibold text-gray-900">XXXXXX9821</p>
                    </div>
                    <div className="p-4 bg-gray-50 rounded-xl">
                      <p className="text-xs text-gray-500 mb-1">IFSC Code</p>
                      <p className="font-semibold text-gray-900">HDFC0001234</p>
                    </div>
                    <div className="p-4 bg-green-50 rounded-xl border border-green-200">
                      <p className="text-xs text-green-600 mb-1">KYC Status</p>
                      <p className="font-semibold text-green-700 flex items-center gap-1">
                        <CheckCircle className="w-4 h-4" /> Verified
                      </p>
                    </div>
                  </div>
                </div>

                {/* Documents */}
                <div>
                  <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                    <FileText className="w-5 h-5" />
                    Documents
                  </h3>
                  <div className="space-y-3">
                    {[
                      { name: "PAN Card", status: "Verified", date: "10 Jan 2024" },
                      { name: "Aadhaar Card", status: "Verified", date: "10 Jan 2024" },
                      { name: "Bank Statement", status: "Verified", date: "15 Feb 2024" },
                    ].map((doc, idx) => (
                      <div key={idx} className="p-4 bg-gray-50 rounded-xl border border-gray-200 flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <FileText className="w-5 h-5 text-gray-600" />
                          <div>
                            <p className="font-medium text-gray-900">{doc.name}</p>
                            <p className="text-sm text-gray-500">{doc.date}</p>
                          </div>
                        </div>
                        <span className="flex items-center gap-1 text-sm text-green-600">
                          <CheckCircle className="w-4 h-4" />
                          {doc.status}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Security Tab */}
            {activeTab === "security" && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                    <Shield className="w-5 h-5" />
                    Security Settings
                  </h3>
                  <div className="space-y-4">
                    <div className="p-4 bg-gray-50 rounded-xl border border-gray-200 flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <Lock className="w-5 h-5 text-gray-600" />
                        <div>
                          <p className="font-medium text-gray-900">Password</p>
                          <p className="text-sm text-gray-500">Last changed 30 days ago</p>
                        </div>
                      </div>
                      <button className="text-sm text-blue-600 hover:underline">Change</button>
                    </div>

                    <div className="p-4 bg-green-50 rounded-xl border border-green-200 flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <Smartphone className="w-5 h-5 text-green-600" />
                        <div>
                          <p className="font-medium text-gray-900">Two-Factor Authentication</p>
                          <p className="text-sm text-green-600 flex items-center gap-1">
                            <CheckCircle className="w-3 h-3" /> Enabled
                          </p>
                        </div>
                      </div>
                      <button className="text-sm text-gray-600 hover:underline">Manage</button>
                    </div>

                    <div className="p-4 bg-gray-50 rounded-xl border border-gray-200 flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <Globe className="w-5 h-5 text-gray-600" />
                        <div>
                          <p className="font-medium text-gray-900">Login Sessions</p>
                          <p className="text-sm text-gray-500">2 active devices</p>
                        </div>
                      </div>
                      <button className="text-sm text-blue-600 hover:underline">View All</button>
                    </div>
                  </div>
                </div>

                {/* Preferences */}
                <div>
                  <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                    <Bell className="w-5 h-5" />
                    Notifications & Preferences
                  </h3>
                  <div className="space-y-3">
                    <label className="flex items-center justify-between p-4 bg-gray-50 rounded-xl border border-gray-200 cursor-pointer hover:border-gray-300 transition">
                      <div className="flex items-center gap-3">
                        <Mail className="w-5 h-5 text-gray-600" />
                        <div>
                          <p className="font-medium text-gray-900">Email Notifications</p>
                          <p className="text-sm text-gray-500">Receive trade confirmations via email</p>
                        </div>
                      </div>
                      <input type="checkbox" defaultChecked className="w-5 h-5 accent-green-600" />
                    </label>

                    <label className="flex items-center justify-between p-4 bg-gray-50 rounded-xl border border-gray-200 cursor-pointer hover:border-gray-300 transition">
                      <div className="flex items-center gap-3">
                        <Bell className="w-5 h-5 text-gray-600" />
                        <div>
                          <p className="font-medium text-gray-900">Push Notifications</p>
                          <p className="text-sm text-gray-500">Get alerts for price movements</p>
                        </div>
                      </div>
                      <input type="checkbox" defaultChecked className="w-5 h-5 accent-green-600" />
                    </label>

                    <label className="flex items-center justify-between p-4 bg-gray-50 rounded-xl border border-gray-200 cursor-pointer hover:border-gray-300 transition">
                      <div className="flex items-center gap-3">
                        <Smartphone className="w-5 h-5 text-gray-600" />
                        <div>
                          <p className="font-medium text-gray-900">SMS Alerts</p>
                          <p className="text-sm text-gray-500">Transaction alerts via SMS</p>
                        </div>
                      </div>
                      <input type="checkbox" className="w-5 h-5 accent-green-600" />
                    </label>

                    <label className="flex items-center justify-between p-4 bg-gray-50 rounded-xl border border-gray-200 cursor-pointer hover:border-gray-300 transition">
                      <div className="flex items-center gap-3">
                        <Activity className="w-5 h-5 text-gray-600" />
                        <div>
                          <p className="font-medium text-gray-900">Market Insights</p>
                          <p className="text-sm text-gray-500">Weekly market analysis and tips</p>
                        </div>
                      </div>
                      <input type="checkbox" defaultChecked className="w-5 h-5 accent-green-600" />
                    </label>
                  </div>
                </div>

                {/* Activity Log */}
                <div>
                  <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                    <Clock className="w-5 h-5" />
                    Recent Activity
                  </h3>
                  <div className="space-y-2">
                    {[
                      { action: "Logged in from Chrome", time: "2 hours ago", device: "Windows PC" },
                      { action: "Password changed", time: "30 days ago", device: "Mobile App" },
                      { action: "2FA enabled", time: "45 days ago", device: "Web Browser" },
                      { action: "Profile updated", time: "60 days ago", device: "Mobile App" },
                    ].map((activity, idx) => (
                      <div key={idx} className="p-3 bg-gray-50 rounded-lg flex items-center justify-between">
                        <div>
                          <p className="text-sm font-medium text-gray-900">{activity.action}</p>
                          <p className="text-xs text-gray-500">{activity.device}</p>
                        </div>
                        <p className="text-xs text-gray-500">{activity.time}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Quick Actions Footer */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h3 className="font-semibold text-gray-900">Need Help?</h3>
              <p className="text-sm text-gray-600">Contact our support team or visit help center</p>
            </div>
            <div className="flex gap-3">
              <button className="flex items-center gap-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition">
                <HelpCircle className="w-4 h-4" />
                Help Center
              </button>
              <button className="flex items-center gap-2 px-4 py-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition">
                <LogOut className="w-4 h-4" />
                Logout
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}