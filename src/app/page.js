"use client";
export const dynamic = "force-dynamic";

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
import DematSteps from "@/components/DematSteps";
import InvestmentOptions from "@/components/InvestmentOptions";
import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import TransactionCharges from "@/components/TransactionCharges";
import SeamlessInvesting from "@/components/SeamlessInvesting";
import Features from "@/components/Features";
import Footer from "@/components/Footer";
import FaqSection from "@/components/FaqSection";
import LatestNews from "@/components/LatestNews";
import WhyTradeX from "@/components/WhyTradeX";
import LearnStockMarket from "@/components/LearnStockMarket";
import TradingToolsCalculators from "@/components/TradingToolsCalculators";
import ReferralProgram from "@/components/ReferralProgram";


export default function Home() {
  const [showLogin, setShowLogin] = useState(false);
  const [showLangMenu, setShowLangMenu] = useState(false);
  const [selectedLang, setSelectedLang] = useState("English");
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

  const handleLangSelect = (lang) => {
    setSelectedLang(lang);
    setShowLangMenu(false);
  };

  return (
    <div className="min-h-screen bg-white text-[#1E1E1E] font-sans flex flex-col">
      {/* NAVBAR */}
      <Header
        selectedLang={selectedLang}
        onLangChange={setSelectedLang}
        onLoginClick={() => setShowLogin(true)}
      />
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
      <HeroSection selectedLang={selectedLang} />
      <TransactionCharges selectedLang={selectedLang} />
      <LearnStockMarket selectedLang={selectedLang} />
      {/* Dashboard Preview */}
      <div className="mt-16 relative w-full flex justify-center">
        <Image
          src="/dashboard-preview.png"
          alt="Dashboard Preview"
          width={900}
          height={800}
          className="rounded-2xl shadow-xl border border-gray-200"
        />
      </div>
      <SeamlessInvesting selectedLang={selectedLang} />
      <DematSteps selectedLang={selectedLang} />
      <InvestmentOptions selectedLang={selectedLang} />
      <Features selectedLang={selectedLang} />
      <TradingToolsCalculators selectedLang={selectedLang} />
      <ReferralProgram selectedLang={selectedLang} />
      <LatestNews selectedLang={selectedLang} />
      <WhyTradeX selectedLang={selectedLang} />
      <FaqSection selectedLang={selectedLang} />
      {/* MOBILE APP PROMO */}
     {/* MOBILE APP PROMO */}
      <section className="py-20 px-6 text-center relative bg-white">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_right,rgba(168,224,99,0.15),transparent_70%)]"></div>
        <div className="max-w-3xl mx-auto">
          <Smartphone className="mx-auto text-[#34C759] mb-4" size={42} />
          
          {/* Heading */}
          <h3 className="text-3xl font-semibold mb-4 text-[#1E1E1E]">
            {selectedLang === "Hindi" && "कहीं भी, कभी भी ट्रेड करें 📱"}
            {selectedLang === "Marathi" && "कोठेही, कधीही ट्रेड करा 📱"}
            {selectedLang === "English" && "Trade Anywhere, Anytime 📱"}
          </h3>
          
          {/* Description */}
          <p className="text-gray-600 mb-8">
            {selectedLang === "Hindi" && "बाजारों से जुड़े रहें चाहे आप कहीं भी हों। TradeX मोबाइल ऐप के साथ आसानी से निवेश और मॉनिटर करें।"}
            {selectedLang === "Marathi" && "बाजाराशी कनेक्टेड रहा, कुठेही असलात तरी. TradeX मोबाइल अॅप वापरून सहजपणे गुंतवणूक आणि मॉनिटर करा."}
            {selectedLang === "English" && "Stay connected with the markets wherever you are. The TradeX mobile app lets you monitor and invest with ease."}
          </p>
          
          {/* Buttons */}
          <div className="flex justify-center gap-4 flex-wrap">
            <button className="px-6 py-3 bg-[#A8E063] text-[#1E1E1E] rounded-lg font-semibold hover:bg-[#34C759] transition flex items-center gap-2">
              <Image src="/playStore.png" alt="Play Store" width={20} height={20} />
              {selectedLang === "Hindi" && "प्ले स्टोर पर पाएं"}
              {selectedLang === "Marathi" && "प्ले स्टोर वर मिळवा"}
              {selectedLang === "English" && "Get on Play Store"}
            </button>
            <button className="px-6 py-3 bg-[#A8E063] text-[#1E1E1E] rounded-lg font-semibold hover:bg-[#34C759] transition flex items-center gap-2">
              <Image src="/appStore.png" alt="App Store" width={40} height={40} />
              {selectedLang === "Hindi" && "ऐप स्टोर से डाउनलोड करें"}
              {selectedLang === "Marathi" && "ऍप स्टोर वर डाउनलोड करा"}
              {selectedLang === "English" && "Download on App Store"}
            </button>
          </div>
        </div>
      </section>

      <Footer selectedLang={selectedLang} />

      
      <LoginModal show={showLogin} onClose={() => setShowLogin(false)} selectedLang={selectedLang} />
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
