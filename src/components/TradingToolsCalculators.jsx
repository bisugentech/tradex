"use client";
import { useState } from "react";
import { 
  Calculator, 
  TrendingUp, 
  PieChart, 
  DollarSign, 
  Percent,
  ArrowRight,
  IndianRupee,
  Calendar,
  Target
} from "lucide-react";

export default function TradingToolsCalculators({ selectedLang }) {
  const [activeCalculator, setActiveCalculator] = useState("sip");
  const [sipAmount, setSipAmount] = useState(5000);
  const [sipYears, setSipYears] = useState(10);
  const [sipRate, setSipRate] = useState(12);

  const translations = {
    English: {
      heading: (
        <>
          Smart <span className="text-[#34C759]">Calculators</span> for Better Decisions
        </>
      ),
      subtitle: "Make informed investment decisions with our suite of powerful financial calculators. Plan your investments, estimate returns, and optimize your trading strategy.",
      calculators: [
        { id: "sip", name: "SIP Calculator", icon: TrendingUp },
        { id: "brokerage", name: "Brokerage Calculator", icon: Calculator },
        { id: "margin", name: "Margin Calculator", icon: DollarSign },
        { id: "tax", name: "Tax Calculator", icon: Percent },
      ],
      sipCalculator: {
        monthlyInvestment: "Monthly Investment",
        timePeriod: "Time Period (Years)",
        expectedReturn: "Expected Return (%)",
        calculate: "Calculate Returns",
        results: {
          invested: "Total Invested",
          estimated: "Estimated Returns",
          totalValue: "Total Value",
        }
      },
      features: [
        {
          title: "Real-Time Calculations",
          desc: "Get instant results with accurate calculations based on current market data."
        },
        {
          title: "Multiple Tools",
          desc: "Access SIP, brokerage, margin, tax, and CAGR calculators in one place."
        },
        {
          title: "Easy to Use",
          desc: "Simple interface designed for both beginners and experienced investors."
        }
      ]
    },
    Hindi: {
      heading: (
        <>
          बेहतर निर्णयों के लिए स्मार्ट <span className="text-[#34C759]">कैलकुलेटर</span>
        </>
      ),
      subtitle: "हमारे शक्तिशाली वित्तीय कैलकुलेटर के साथ सूचित निवेश निर्णय लें। अपने निवेश की योजना बनाएं, रिटर्न का अनुमान लगाएं और अपनी ट्रेडिंग रणनीति को अनुकूलित करें।",
      calculators: [
        { id: "sip", name: "SIP कैलकुलेटर", icon: TrendingUp },
        { id: "brokerage", name: "ब्रोकरेज कैलकुलेटर", icon: Calculator },
        { id: "margin", name: "मार्जिन कैलकुलेटर", icon: DollarSign },
        { id: "tax", name: "टैक्स कैलकुलेटर", icon: Percent },
      ],
      sipCalculator: {
        monthlyInvestment: "मासिक निवेश",
        timePeriod: "समय अवधि (वर्ष)",
        expectedReturn: "अपेक्षित रिटर्न (%)",
        calculate: "रिटर्न की गणना करें",
        results: {
          invested: "कुल निवेश",
          estimated: "अनुमानित रिटर्न",
          totalValue: "कुल मूल्य",
        }
      },
      features: [
        {
          title: "रियल-टाइम गणना",
          desc: "वर्तमान बाजार डेटा के आधार पर सटीक गणना के साथ तत्काल परिणाम प्राप्त करें।"
        },
        {
          title: "कई उपकरण",
          desc: "एक ही स्थान पर SIP, ब्रोकरेज, मार्जिन, टैक्स और CAGR कैलकुलेटर एक्सेस करें।"
        },
        {
          title: "उपयोग में आसान",
          desc: "शुरुआती और अनुभवी निवेशकों दोनों के लिए डिज़ाइन किया गया सरल इंटरफ़ेस।"
        }
      ]
    },
    Marathi: {
      heading: (
        <>
          चांगल्या निर्णयांसाठी स्मार्ट <span className="text-[#34C759]">कॅल्क्युलेटर</span>
        </>
      ),
      subtitle: "आमच्या शक्तिशाली आर्थिक कॅल्क्युलेटरच्या सहाय्याने माहितीपूर्ण गुंतवणूक निर्णय घ्या. तुमच्या गुंतवणुकीची योजना करा, रिटर्नचा अंदाज लावा आणि तुमची ट्रेडिंग धोरण अनुकूल करा.",
      calculators: [
        { id: "sip", name: "SIP कॅल्क्युलेटर", icon: TrendingUp },
        { id: "brokerage", name: "ब्रोकरेज कॅल्क्युलेटर", icon: Calculator },
        { id: "margin", name: "मार्जिन कॅल्क्युलेटर", icon: DollarSign },
        { id: "tax", name: "कर कॅल्क्युलेटर", icon: Percent },
      ],
      sipCalculator: {
        monthlyInvestment: "मासिक गुंतवणूक",
        timePeriod: "कालावधी (वर्षे)",
        expectedReturn: "अपेक्षित परतावा (%)",
        calculate: "परताव्याची गणना करा",
        results: {
          invested: "एकूण गुंतवणूक",
          estimated: "अंदाजित परतावा",
          totalValue: "एकूण मूल्य",
        }
      },
      features: [
        {
          title: "रिअल-टाइम गणना",
          desc: "वर्तमान बाजार डेटावर आधारित अचूक गणनेसह त्वरित परिणाम मिळवा।"
        },
        {
          title: "अनेक साधने",
          desc: "एकाच ठिकाणी SIP, ब्रोकरेज, मार्जिन, टॅक्स आणि CAGR कॅल्क्युलेटर ऍक्सेस करा।"
        },
        {
          title: "वापरण्यास सोपे",
          desc: "नवशिक्या आणि अनुभवी गुंतवणूकदार दोघांसाठी डिझाइन केलेले साधे इंटरफेस।"
        }
      ]
    }
  };

  const t = translations[selectedLang] || translations.English;

  // SIP Calculation
  const monthlyAmount = sipAmount;
  const months = sipYears * 12;
  const monthlyRate = sipRate / 12 / 100;
  
  const futureValue = monthlyAmount * (((Math.pow(1 + monthlyRate, months) - 1) / monthlyRate) * (1 + monthlyRate));
  const invested = monthlyAmount * months;
  const estimatedReturns = futureValue - invested;

  return (
    <section className="bg-gradient-to-b from-white to-gray-50 py-20 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            {t.heading}
          </h2>
          <p className="text-gray-600 max-w-3xl mx-auto leading-relaxed">
            {t.subtitle}
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 items-start">
          {/* Left: Calculator Interface */}
          <div className="bg-white rounded-2xl shadow-xl border border-gray-200 p-6 lg:p-8">
            {/* Calculator Tabs */}
            <div className="grid grid-cols-2 gap-3 mb-8">
              {t.calculators.map((calc) => {
                const Icon = calc.icon;
                return (
                  <button
                    key={calc.id}
                    onClick={() => setActiveCalculator(calc.id)}
                    className={`flex items-center gap-2 p-4 rounded-xl transition-all ${
                      activeCalculator === calc.id
                        ? "bg-[#34C759] text-white shadow-lg"
                        : "bg-gray-50 text-gray-700 hover:bg-gray-100"
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    <span className="font-medium text-sm">{calc.name}</span>
                  </button>
                );
              })}
            </div>

            {/* SIP Calculator Form */}
            {activeCalculator === "sip" && (
              <div className="space-y-6">
                <div>
                  <label className="flex items-center justify-between mb-3">
                    <span className="text-sm font-medium text-gray-700">
                      {t.sipCalculator.monthlyInvestment}
                    </span>
                    <span className="text-lg font-bold text-[#34C759]">
                      ₹{sipAmount.toLocaleString()}
                    </span>
                  </label>
                  <input
                    type="range"
                    min="500"
                    max="100000"
                    step="500"
                    value={sipAmount}
                    onChange={(e) => setSipAmount(Number(e.target.value))}
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-[#34C759]"
                  />
                  <div className="flex justify-between text-xs text-gray-500 mt-1">
                    <span>₹500</span>
                    <span>₹1,00,000</span>
                  </div>
                </div>

                <div>
                  <label className="flex items-center justify-between mb-3">
                    <span className="text-sm font-medium text-gray-700">
                      {t.sipCalculator.timePeriod}
                    </span>
                    <span className="text-lg font-bold text-[#34C759]">
                      {sipYears} {selectedLang === "English" ? "Years" : selectedLang === "Hindi" ? "वर्ष" : "वर्षे"}
                    </span>
                  </label>
                  <input
                    type="range"
                    min="1"
                    max="30"
                    value={sipYears}
                    onChange={(e) => setSipYears(Number(e.target.value))}
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-[#34C759]"
                  />
                  <div className="flex justify-between text-xs text-gray-500 mt-1">
                    <span>1</span>
                    <span>30</span>
                  </div>
                </div>

                <div>
                  <label className="flex items-center justify-between mb-3">
                    <span className="text-sm font-medium text-gray-700">
                      {t.sipCalculator.expectedReturn}
                    </span>
                    <span className="text-lg font-bold text-[#34C759]">
                      {sipRate}%
                    </span>
                  </label>
                  <input
                    type="range"
                    min="1"
                    max="30"
                    value={sipRate}
                    onChange={(e) => setSipRate(Number(e.target.value))}
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-[#34C759]"
                  />
                  <div className="flex justify-between text-xs text-gray-500 mt-1">
                    <span>1%</span>
                    <span>30%</span>
                  </div>
                </div>

                {/* Results */}
                <div className="mt-8 space-y-4">
                  <div className="bg-gradient-to-r from-blue-50 to-blue-100 rounded-xl p-4 border border-blue-200">
                    <p className="text-sm text-blue-700 mb-1">{t.sipCalculator.results.invested}</p>
                    <p className="text-2xl font-bold text-blue-900">₹{invested.toLocaleString('en-IN', { maximumFractionDigits: 0 })}</p>
                  </div>

                  <div className="bg-gradient-to-r from-green-50 to-green-100 rounded-xl p-4 border border-green-200">
                    <p className="text-sm text-green-700 mb-1">{t.sipCalculator.results.estimated}</p>
                    <p className="text-2xl font-bold text-green-900">₹{estimatedReturns.toLocaleString('en-IN', { maximumFractionDigits: 0 })}</p>
                  </div>

                  <div className="bg-gradient-to-r from-[#34C759]/10 to-[#A8E063]/10 rounded-xl p-4 border border-[#34C759]/30">
                    <p className="text-sm text-[#34C759] mb-1">{t.sipCalculator.results.totalValue}</p>
                    <p className="text-3xl font-bold text-[#1E1E1E]">₹{futureValue.toLocaleString('en-IN', { maximumFractionDigits: 0 })}</p>
                  </div>
                </div>

                <button className="w-full bg-[#34C759] text-white py-4 rounded-xl font-semibold hover:bg-[#2BA84A] transition flex items-center justify-center gap-2 shadow-lg">
                  {t.sipCalculator.calculate}
                  <ArrowRight className="w-5 h-5" />
                </button>
              </div>
            )}

            {/* Other Calculator Placeholders */}
            {activeCalculator !== "sip" && (
              <div className="text-center py-12">
                <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Calculator className="w-10 h-10 text-gray-400" />
                </div>
                <p className="text-gray-600">
                  {selectedLang === "English" && "Calculator coming soon..."}
                  {selectedLang === "Hindi" && "कैलकुलेटर जल्द आ रहा है..."}
                  {selectedLang === "Marathi" && "कॅल्क्युलेटर लवकरच येत आहे..."}
                </p>
              </div>
            )}
          </div>

          {/* Right: Features */}
          <div className="space-y-6">
            <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 bg-[#E8FFF0] rounded-full">
                  <Target className="w-6 h-6 text-[#34C759]" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900">
                  {selectedLang === "English" && "Why Use Our Calculators?"}
                  {selectedLang === "Hindi" && "हमारे कैलकुलेटर का उपयोग क्यों करें?"}
                  {selectedLang === "Marathi" && "आमचे कॅल्क्युलेटर का वापरावेत?"}
                </h3>
              </div>

              <div className="space-y-4">
                {t.features.map((feature, idx) => (
                  <div
                    key={idx}
                    className="p-4 bg-gray-50 rounded-xl hover:bg-[#F6FFF9] hover:border hover:border-[#CFFDD9] transition"
                  >
                    <h4 className="font-semibold text-[#1E1E1E] mb-2 flex items-center gap-2">
                      <div className="w-2 h-2 bg-[#34C759] rounded-full"></div>
                      {feature.title}
                    </h4>
                    <p className="text-gray-600 text-sm leading-relaxed pl-4">
                      {feature.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Stats Card */}
            <div className="bg-gradient-to-br from-[#34C759] to-[#2BA84A] rounded-2xl shadow-lg p-8 text-white">
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <p className="text-white/80 text-sm mb-1">
                    {selectedLang === "English" && "Total Calculations"}
                    {selectedLang === "Hindi" && "कुल गणनाएं"}
                    {selectedLang === "Marathi" && "एकूण गणना"}
                  </p>
                  <p className="text-3xl font-bold">1M+</p>
                </div>
                <div>
                  <p className="text-white/80 text-sm mb-1">
                    {selectedLang === "English" && "Active Users"}
                    {selectedLang === "Hindi" && "सक्रिय उपयोगकर्ता"}
                    {selectedLang === "Marathi" && "सक्रिय वापरकर्ते"}
                  </p>
                  <p className="text-3xl font-bold">50K+</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}