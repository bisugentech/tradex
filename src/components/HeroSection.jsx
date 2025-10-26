"use client";
import React from "react";

export default function HeroSection({ selectedLang }) {
  const translations = {
    English: {
      title: (
        <>
          Trade Smarter with{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#34C759] to-[#A8E063]">
            TradeX
          </span>
        </>
      ),
      subtitle:
        "Your all-in-one platform for Stocks, F&O, and Mutual Funds — built for next-gen investors.",
      investText: (
        <>
          Invest in Stocks at <span className="text-[#34C759]">₹0 Brokerage</span>
        </>
      ),
      openText: (
        <>
          Open your <span className="text-[#34C759] font-semibold">FREE</span>{" "}
          demat account in minutes!
        </>
      ),
      inputPlaceholder: "Enter your mobile number",
      users: "1 Mn+ Active Users",
      rating: "4.5 Play Store Rating",
    },

    Hindi: {
      title: (
        <>
          स्मार्ट ट्रेड करें{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#34C759] to-[#A8E063]">
            TradeX
          </span>{" "}
          के साथ
        </>
      ),
      subtitle:
        "स्टॉक्स, F&O, और म्यूचुअल फंड्स के लिए एक ऑल-इन-वन प्लेटफॉर्म — नए जमाने के निवेशकों के लिए बनाया गया।",
      investText: (
        <>
          शेयरों में निवेश करें{" "}
          <span className="text-[#34C759]">₹0 ब्रोकरेज</span> पर
        </>
      ),
      openText: (
        <>
          कुछ ही मिनटों में{" "}
          <span className="text-[#34C759] font-semibold">फ्री</span> डिमैट
          अकाउंट खोलें!
        </>
      ),
      inputPlaceholder: "अपना मोबाइल नंबर दर्ज करें",
      users: "1 मिलियन+ सक्रिय उपयोगकर्ता",
      rating: "4.5 प्ले स्टोर रेटिंग",
    },

    Marathi: {
      title: (
        <>
          स्मार्ट ट्रेड करा{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#34C759] to-[#A8E063]">
            TradeX
          </span>{" "}
          सोबत
        </>
      ),
      subtitle:
        "शेअर्स, F&O आणि म्युच्युअल फंड्ससाठी सर्व-इन-वन प्लॅटफॉर्म — नवीन पिढीच्या गुंतवणूकदारांसाठी.",
      investText: (
        <>
          शेअर्समध्ये गुंतवणूक करा{" "}
          <span className="text-[#34C759]">₹0 ब्रोकरेज</span> मध्ये
        </>
      ),
      openText: (
        <>
          काही मिनिटांत{" "}
          <span className="text-[#34C759] font-semibold">फ्री</span> डिमॅट
          खाते उघडा!
        </>
      ),
      inputPlaceholder: "तुमचा मोबाईल नंबर टाका",
      users: "1 मिलियन+ सक्रिय वापरकर्ते",
      rating: "4.5 प्ले स्टोअर रेटिंग",
    },
  };

  const t = translations[selectedLang] || translations.English;

  return (
    <section className="min-h-screen flex items-center justify-center px-6 py-20 relative bg-white overflow-hidden">
      {/* Minimalist Background - Subtle gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-gray-50 via-white to-gray-50"></div>
      
      {/* Single subtle orb */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-gradient-to-br from-[#34C759]/5 to-[#4F46E5]/5 rounded-full blur-3xl"></div>

      <div className="relative z-10 w-full max-w-4xl mx-auto text-center">
        
        {/* Title - Cleaner spacing */}
        <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
          {t.title}
        </h1>

        {/* Subtitle - Better readability */}
        <p className="text-gray-600 text-lg md:text-xl mb-12 max-w-2xl mx-auto leading-relaxed">
          {t.subtitle}
        </p>

        {/* Inline Brokerage Info - Cleaner design */}
        <div className="mb-10">
          <p className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
            {t.investText}
          </p>
          <p className="text-base text-gray-600">{t.openText}</p>
        </div>

        {/* Mobile Input - Centered and prominent */}
        <div className="w-full max-w-lg mx-auto mb-12">
          <div className="flex rounded-2xl overflow-hidden bg-white border border-gray-200 shadow-sm hover:shadow-md hover:border-[#34C759]/30 transition-all duration-300 focus-within:border-[#34C759] focus-within:shadow-md">
            <div className="flex items-center px-4 text-gray-700 border-r border-gray-200 font-medium text-sm">
              +91
            </div>
            <input
              type="tel"
              placeholder={t.inputPlaceholder}
              maxLength="10"
              className="flex-1 px-5 py-4 outline-none text-gray-800 placeholder-gray-400"
            />
            <button className="px-7 bg-gradient-to-r from-[#34C759] to-[#00A855] hover:from-[#00A855] hover:to-[#34C759] transition-all duration-300 flex items-center justify-center group">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5 text-white transform group-hover:translate-x-1 transition-transform"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2.5}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M14 5l7 7m0 0l-7 7m7-7H3"
                />
              </svg>
            </button>
          </div>
          <p className="text-xs text-gray-500 mt-3">
            By continuing, you agree to our Terms & Privacy Policy
          </p>
        </div>

        {/* Info Badges - Minimalist inline */}
        <div className="flex flex-wrap items-center justify-center gap-8 text-sm">
          <div className="flex items-center gap-2.5">
            <div className="flex items-center justify-center w-9 h-9 bg-[#34C759]/10 rounded-full">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-4 w-4 text-[#34C759]"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                />
              </svg>
            </div>
            <span className="font-medium text-gray-700">{t.users}</span>
          </div>

          <div className="w-px h-6 bg-gray-200"></div>

          <div className="flex items-center gap-2.5">
            <div className="flex items-center justify-center w-9 h-9 bg-amber-50 rounded-full">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-4 w-4 text-amber-500"
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.14 3.507a1 1 0 00.95.69h3.688c.969 0 1.371 1.24.588 1.81l-2.986 2.17a1 1 0 00-.364 1.118l1.14 3.507c.3.921-.755 1.688-1.54 1.118l-2.986-2.17a1 1 0 00-1.176 0l-2.986 2.17c-.784.57-1.838-.197-1.539-1.118l1.14-3.507a1 1 0 00-.364-1.118L2.68 8.934c-.783-.57-.38-1.81.588-1.81h3.688a1 1 0 00.95-.69l1.14-3.507z" />
              </svg>
            </div>
            <span className="font-medium text-gray-700">{t.rating}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
