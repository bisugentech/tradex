"use client";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, LineChart, BarChart3, ShieldCheck, Smartphone } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#0a0b0f] text-gray-100 font-sans flex flex-col">
      {/* NAVBAR */}
      <header className="flex items-center justify-between px-8 py-4 border-b border-gray-800 bg-[#0a0b0f]/80 backdrop-blur-md sticky top-0 z-50">
        <div className="flex items-center gap-3">
          <Image src="/logo.png" alt="TradeX Logo" width={36} height={36} className="rounded-full" />
          <h1 className="text-xl font-semibold text-white">TradeX</h1>
        </div>
        <nav className="hidden md:flex items-center gap-8 text-sm">
          <Link href="#features" className="hover:text-white/90 transition">Features</Link>
          <Link href="#about" className="hover:text-white/90 transition">About</Link>
          <Link href="#pricing" className="hover:text-white/90 transition">Pricing</Link>
          <Link href="#contact" className="hover:text-white/90 transition">Contact</Link>
        </nav>
        <div className="flex items-center gap-4">
          <Link
            href="/dashboard/stocks"
            className="px-4 py-2 bg-gradient-to-r from-green-500 to-emerald-400 rounded-lg text-sm font-medium hover:opacity-90 transition"
          >
            Launch App
          </Link>
        </div>
      </header>

      {/* HERO SECTION */}
      <section className="flex flex-col items-center justify-center flex-1 text-center px-6 py-24 relative">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(0,255,153,0.15),transparent_70%)]"></div>
        <h2 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
          Trade Smarter with <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-emerald-500">TradeX</span>
        </h2>
        <p className="text-gray-400 max-w-2xl text-lg mb-10">
          Your all-in-one platform for Stocks, F&O, and Mutual Funds — built for next-gen investors.
        </p>

        <div className="flex flex-col sm:flex-row gap-4">
          <Link
            href="/dashboard/stocks"
            className="px-6 py-3 bg-green-500 text-black rounded-lg font-semibold hover:bg-green-400 transition"
          >
            Get Started
          </Link>
          <Link
            href="#features"
            className="px-6 py-3 border border-gray-700 rounded-lg font-semibold text-gray-300 hover:border-green-400 transition"
          >
            Learn More
          </Link>
        </div>

        <div className="mt-16 relative w-full flex justify-center">
          <Image
            src="/dashboard-preview.png"
            alt="Dashboard Preview"
            width={900}
            height={500}
            className="rounded-2xl shadow-2xl border border-gray-800"
          />
        </div>
      </section>

      {/* FEATURES SECTION */}
      <section id="features" className="py-24 px-6 bg-[#0c0d12] border-t border-gray-800">
        <h3 className="text-center text-3xl font-bold mb-12">Why Choose TradeX?</h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 max-w-6xl mx-auto">
          <FeatureCard
            icon={<LineChart size={28} className="text-green-400" />}
            title="Advanced Analytics"
            desc="Track live charts, insights, and portfolio performance in real-time with AI-powered analytics."
          />
          <FeatureCard
            icon={<BarChart3 size={28} className="text-blue-400" />}
            title="Smart Investing"
            desc="Automated SIPs, investment recommendations, and goal tracking — all personalized for you."
          />
          <FeatureCard
            icon={<ShieldCheck size={28} className="text-emerald-400" />}
            title="Secure & Reliable"
            desc="End-to-end encryption with 2FA and multi-layered protection for all your trades."
          />
        </div>
      </section>

      {/* MOBILE APP PROMO */}
      <section className="py-20 px-6 text-center relative">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_right,rgba(0,255,153,0.1),transparent_70%)]"></div>
        <div className="max-w-3xl mx-auto">
          <Smartphone className="mx-auto text-green-400 mb-4" size={42} />
          <h3 className="text-3xl font-semibold mb-4">Trade Anywhere, Anytime 📱</h3>
          <p className="text-gray-400 mb-8">
            Stay connected with the markets wherever you are. The TradeX mobile app lets you monitor and invest with ease.
          </p>
          <div className="flex justify-center gap-4 flex-wrap">
            <button className="px-6 py-3 bg-white text-black rounded-lg font-semibold hover:bg-gray-200 transition flex items-center gap-2">
              <Image src="/playstore.svg" alt="Play Store" width={20} height={20} />
              Get on Play Store
            </button>
            <button className="px-6 py-3 bg-white text-black rounded-lg font-semibold hover:bg-gray-200 transition flex items-center gap-2">
              <Image src="/apple.svg" alt="App Store" width={20} height={20} />
              Download on App Store
            </button>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-gray-800 py-8 text-center text-sm text-gray-500">
        <p>© {new Date().getFullYear()} <span className="text-gray-300 font-medium">TradeX</span>. All rights reserved.</p>
        <div className="mt-2 flex justify-center gap-4">
          <Link href="#" className="hover:text-green-400 transition">Privacy Policy</Link>
          <Link href="#" className="hover:text-green-400 transition">Terms of Service</Link>
        </div>
      </footer>
    </div>
  );
}

function FeatureCard({ icon, title, desc }) {
  return (
    <div className="bg-[#111217] rounded-2xl p-6 border border-gray-800 hover:border-green-400/50 transition-all duration-300 shadow-lg hover:shadow-green-500/10">
      <div className="mb-4">{icon}</div>
      <h4 className="text-lg font-semibold mb-2">{title}</h4>
      <p className="text-gray-400 text-sm leading-relaxed">{desc}</p>
    </div>
  );
}
