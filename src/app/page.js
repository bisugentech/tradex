"use client";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  LineChart,
  BarChart3,
  ShieldCheck,
  Smartphone,
} from "lucide-react";
import { useEffect, useState } from "react";
import { Percent, IndianRupee } from "lucide-react";
import LoginModal from "@/components/LoginModal";

export default function Home() {
  const [showLogin, setShowLogin] = useState(false);
  const [markets, setMarkets] = useState([
    { name: "NIFTY 50", value: "22,540.60", change: "+0.45%", up: true },
    { name: "SENSEX", value: "74,325.10", change: "+0.32%", up: true },
    { name: "BANK NIFTY", value: "49,125.45", change: "-0.24%", up: false },
    { name: "GOLD", value: "67,245.00", change: "+0.10%", up: true },
    { name: "SILVER", value: "78,320.50", change: "-0.35%", up: false },
    { name: "CRUDE OIL", value: "6,850.20", change: "+0.15%", up: true },
  ]);

  useEffect(() => {
    const interval = setInterval(() => {
      setMarkets((prev) =>
        prev.map((m) => ({
          ...m,
          value: (
            parseFloat(m.value.replace(/,/g, "")) +
            (Math.random() - 0.5) * 20
          )
            .toFixed(2)
            .replace(/\B(?=(\d{3})+(?!\d))/g, ","),
          change: `${(Math.random() * 1 - 0.5).toFixed(2)}%`,
          up: Math.random() > 0.5,
        }))
      );
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-white text-[#1E1E1E] font-sans flex flex-col">
      {/* NAVBAR */}
      <header className="flex items-center justify-between px-8 py-4 border-b border-gray-200 bg-white sticky top-0 z-50 shadow-sm">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <Image
            src="/logo.png"
            alt="TradeX Logo"
            width={36}
            height={36}
            className="rounded-full"
          />
          <h1 className="text-xl font-semibold text-[#1E1E1E]">TradeX</h1>
        </div>

        {/* Navbar Links */}
        <nav className="hidden md:flex items-center gap-8 text-sm">
          <Link href="#features" className="hover:text-[#34C759] transition">
            Features
          </Link>
          <Link href="#about" className="hover:text-[#34C759] transition">
            About
          </Link>
          <Link href="#pricing" className="hover:text-[#34C759] transition">
            Pricing
          </Link>
          <Link href="#contact" className="hover:text-[#34C759] transition">
            Contact
          </Link>
        </nav>

        {/* Right Side Buttons */}
        <div className="flex items-center gap-4">
          <button
            onClick={() => setShowLogin(true)}
            className="px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-[#1E1E1E] hover:border-[#34C759] hover:text-[#34C759] transition"
          >
            Login
          </button>
          <button
            onClick={() => setShowLogin(true)}
            className="px-4 py-2 bg-[#34C759] rounded-lg text-sm font-medium text-[#1E1E1E] hover:bg-[#34C759] transition"
          >
            Open Account
          </button>
        </div>
      </header>
      {/* LIVE MARKET TICKER */}
      <div className="w-full border-b border-gray-200 bg-gray-50 overflow-hidden">
        <div className="animate-scroll flex whitespace-nowrap py-2 text-sm text-gray-700">
          {markets.map((m, i) => (
            <div
              key={i}
              className="flex items-center gap-2 px-6 border-r border-gray-200"
            >
              <span className="font-medium">{m.name}</span>
              <span>{m.value}</span>
              <span
                className={`${
                  m.up ? "text-[#4CAF50]" : "text-[#FF6B6B]"
                } font-semibold`}
              >
                {m.change}
              </span>
            </div>
          ))}
        </div>
      </div>

{/* HERO SECTION */}
<section className="flex flex-col items-center justify-center flex-1 text-center px-6 py-15 relative">
  <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(52,199,89,0.1),transparent_70%)] pointer-events-none"></div>

  {/* Original Headline */}
  <h2 className="text-5xl md:text-6xl font-bold mb-4 leading-tight">
    Trade Smarter with{" "}
    <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#34C759] to-[#A8E063]">
      TradeX
    </span>
  </h2>
  <p className="text-gray-600 max-w-2xl text-lg mb-8">
    Your all-in-one platform for Stocks, F&O, and Mutual Funds — built for
    next-gen investors.
  </p>

  {/* ₹0 Brokerage Style Highlight */}
  <div className="mb-6">
    <p className="text-2xl md:text-3xl font-bold text-gray-900">
      Invest in Stocks at{" "}
      <span className="text-[#34C759]">₹0 Brokerage</span>
    </p>
    <p className="text-sm text-gray-600 mt-1">
      Open your <span className="text-[#34C759] font-semibold">FREE</span> demat account in minutes!
    </p>
  </div>

  {/* Mobile Number Input Box */}
  <div className="w-full max-w-md mb-6 mx-auto">
      <div className="flex rounded-lg overflow-hidden border border-gray-300 shadow-sm bg-white">
        <span className="flex items-center px-3 text-gray-600 border-r border-gray-300 bg-gray-50">+91</span>
        <input
          type="tel"
          placeholder="Enter your mobile number"
          className="flex-1 px-4 py-3 outline-none text-gray-700 placeholder-gray-400"
        />
        <button className="px-5 bg-[#4F46E5] hover:bg-[#4338CA] transition flex items-center justify-center">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-5 w-5 text-white"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14M12 5l7 7-7 7" />
          </svg>
        </button>
      </div>
    </div>

  {/* Supporting Info Badges */}
  <div className="flex flex-col sm:flex-row items-center justify-center gap-4 text-sm text-gray-700">
    <div className="flex items-center gap-2">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className="h-5 w-5 text-[#34C759]"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
      </svg>
      1 Mn+ Active Users
    </div>

    <div className="flex items-center gap-2">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className="h-5 w-5 text-[#FFD700]"
        viewBox="0 0 20 20"
        fill="currentColor"
      >
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.14 3.507a1 1 0 00.95.69h3.688c.969 0 1.371 1.24.588 1.81l-2.986 2.17a1 1 0 00-.364 1.118l1.14 3.507c.3.921-.755 1.688-1.54 1.118l-2.986-2.17a1 1 0 00-1.176 0l-2.986 2.17c-.784.57-1.838-.197-1.539-1.118l1.14-3.507a1 1 0 00-.364-1.118L2.68 8.934c-.783-.57-.38-1.81.588-1.81h3.688a1 1 0 00.95-.69l1.14-3.507z" />
      </svg>
      4.5 Play Store Rating
    </div>
  </div>

  
</section>
<section className="bg-gray-50 py-16">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <h2 className="text-3xl font-bold text-gray-900 mb-12">
          Transaction Charges
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Account Opening Charges */}
          <div className="flex flex-col items-center">
            <div className="flex items-center text-[#34C759] justify-center mb-3">
              <IndianRupee className=" w-6 h-6" />
              <span className="text-6xl font-bold leading-none">0</span>
              <span className="ml-1 font-semibold ">AMC</span>
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              Account Opening Charges
            </h3>
            <p className="text-gray-600">
              No account maintenance charges for the first year
            </p>
          </div>

          {/* Brokerage */}
          <div className="flex flex-col items-center">
            <div className="flex items-center text-[#34C759] justify-center mb-3">
              <IndianRupee className=" w-6 h-6" />
              <span className="text-6xl font-bold leading-none">0</span>
              <span className="ml-1 font-semibold ">Brokerage</span>
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              Equity Delivery, Intraday, F&O, Currencies & Commodities
            </h3>
            <p className="text-gray-600">
              For the first 30 days*, post which normal brokerage will be applicable
            </p>
          </div>

          {/* Margin Trade Funding */}
          <div className="flex flex-col items-center">
            <div className="flex items-center text-[#34C759] justify-center mb-3">
              <span className="text-6xl font-bold leading-none">0</span>
              <Percent className=" w-6 h-6 ml-1" />
              <span className="ml-1 font-semibold">Interest</span>
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              Margin Trade Funding
            </h3>
            <p className="text-gray-600">
              0% for borrowing up to ₹1 lac for the first 30 days
            </p>
          </div>
        </div>
      </div>
    </section>
    {/* Dashboard Preview */}
  <div className="mt-16 relative w-full flex justify-center">
    <Image
      src="/dashboard-preview.png"
      alt="Dashboard Preview"
      width={900}
      height={500}
      className="rounded-2xl shadow-xl border border-gray-200"
    />
  </div>
  {/* SEAMLESS INVESTING SECTION */}
<section className="bg-white py-20 px-6">
  <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
    {/* LEFT: Mobile Mockup / Chart */}
    <div className="relative flex justify-center">
      <div className="w-[320px] md:w-[380px] rounded-3xl shadow-xl border border-gray-200 overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1612010167108-3e6b327405f0?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1170" // Replace with your image (mobile app mockup)
          alt="Fund Details Preview"
          width={400}
          height={400}
          className="rounded-3xl"
        />
      </div>

      {/* Floating Badge */}
      <div className="absolute bottom-4 right-[-40px] bg-white border border-gray-100 rounded-2xl shadow-md px-4 py-3 flex items-center gap-2">
        <div className="p-2 bg-[#E8FFF0] rounded-full">
          <Percent className="text-[#34C759] w-5 h-5" />
        </div>
        <div>
          <p className="text-[#34C759] font-semibold text-sm">
            Zero Commission
          </p>
          <p className="text-gray-500 text-xs">
            On Mutual Fund Investments/SIPs
          </p>
        </div>
      </div>
    </div>

    {/* RIGHT: Text Content */}
    <div className="space-y-6">
      <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
        Seamless <span className="text-[#34C759]">Investing</span>
      </h2>
      <p className="text-gray-600 leading-relaxed">
        Experience effortless investing with <strong>TradeX</strong>.  
        Access expert insights, modern tools, and automated features to grow your wealth smartly.
      </p>

      {/* Cards / Highlights */}
      <div className="space-y-4">
        <div className="bg-[#F6FFF9] border border-[#CFFDD9] rounded-xl p-4 shadow-sm hover:shadow-md transition">
          <h4 className="font-semibold text-[#1E1E1E]">
            Zero Commission on Mutual Fund Investments/SIPs
          </h4>
          <p className="text-gray-600 text-sm mt-1">
            Enjoy compounding returns on your SIPs and mutual funds with no extra costs.
          </p>
        </div>

        <div>
          <h4 className="font-semibold text-[#1E1E1E]">Portfolio Advisory</h4>
          <p className="text-gray-600 text-sm mt-1">
            Get ready-to-invest, expert-built portfolios to make smarter investment decisions.
          </p>
        </div>

        <div>
          <h4 className="font-semibold text-[#1E1E1E]">24/7 Order Placement</h4>
          <p className="text-gray-600 text-sm mt-1">
            Buy and sell stocks, bonds, and mutual funds anytime with our lightning-fast platform.
          </p>
        </div>
      </div>
    </div>
  </div>
</section>




      {/* FEATURES */}
      <section id="features" className="py-24 px-6 bg-gray-50 border-t border-gray-200">
        <h3 className="text-center text-3xl font-bold mb-12 text-[#1E1E1E]">
          Why Choose TradeX?
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 max-w-6xl mx-auto">
          <FeatureCard
            icon={<LineChart size={28} className="text-[#34C759]" />}
            title="Advanced Analytics"
            desc="Track live charts, insights, and portfolio performance in real-time with AI-powered analytics."
          />
          <FeatureCard
            icon={<BarChart3 size={28} className="text-[#34C759]" />}
            title="Smart Investing"
            desc="Automated SIPs, investment recommendations, and goal tracking — all personalized for you."
          />
          <FeatureCard
            icon={<ShieldCheck size={28} className="text-[#34C759]" />}
            title="Secure & Reliable"
            desc="End-to-end encryption with 2FA and multi-layered protection for all your trades."
          />
        </div>
      </section>

      {/* MOBILE APP PROMO */}
      <section className="py-20 px-6 text-center relative bg-white">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_right,rgba(168,224,99,0.15),transparent_70%)]"></div>
        <div className="max-w-3xl mx-auto">
          <Smartphone className="mx-auto text-[#34C759] mb-4" size={42} />
          <h3 className="text-3xl font-semibold mb-4 text-[#1E1E1E]">
            Trade Anywhere, Anytime 📱
          </h3>
          <p className="text-gray-600 mb-8">
            Stay connected with the markets wherever you are. The TradeX mobile
            app lets you monitor and invest with ease.
          </p>
          <div className="flex justify-center gap-4 flex-wrap">
            <button className="px-6 py-3 bg-[#A8E063] text-[#1E1E1E] rounded-lg font-semibold hover:bg-[#34C759] transition flex items-center gap-2">
              <Image
                src="/playstore.svg"
                alt="Play Store"
                width={20}
                height={20}
              />
              Get on Play Store
            </button>
            <button className="px-6 py-3 bg-[#A8E063] text-[#1E1E1E] rounded-lg font-semibold hover:bg-[#34C759] transition flex items-center gap-2">
              <Image src="/apple.svg" alt="App Store" width={20} height={20} />
              Download on App Store
            </button>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-gray-200 py-8 text-center text-sm text-gray-600 bg-gray-50">
        <p>
          © {new Date().getFullYear()}{" "}
          <span className="text-[#34C759] font-medium">TradeX</span>. All rights
          reserved.
        </p>
        <div className="mt-2 flex justify-center gap-4">
          <Link href="#" className="hover:text-[#34C759] transition">
            Privacy Policy
          </Link>
          <Link href="#" className="hover:text-[#34C759] transition">
            Terms of Service
          </Link>
        </div>
      </footer>
      <LoginModal show={showLogin} onClose={() => setShowLogin(false)} />
    </div>
  );
}

/* FEATURE CARD COMPONENT */
function FeatureCard({ icon, title, desc }) {
  return (
    <div className="bg-white rounded-2xl p-6 border border-gray-200 hover:border-[#34C759] transition-all duration-300 shadow-md hover:shadow-[#34C759]/10">
      <div className="mb-4">{icon}</div>
      <h4 className="text-lg font-semibold mb-2 text-[#1E1E1E]">{title}</h4>
      <p className="text-gray-600 text-sm leading-relaxed">{desc}</p>
    </div>
  );
}

/* SCROLL ANIMATION */
<style jsx global>{`
  @keyframes scroll {
    0% {
      transform: translateX(0%);
    }
    100% {
      transform: translateX(-50%);
    }
  }
  .animate-scroll {
    animation: scroll 25s linear infinite;
  }
`}</style>
