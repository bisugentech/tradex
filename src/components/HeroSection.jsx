"use client";
import React from "react";

export default function HeroSection({ selectedLang }) {
    console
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
          समझदारी से ट्रेड करें{" "}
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
    <section className="flex flex-col items-center justify-center flex-1 text-center px-6 py-10 relative">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(52,199,89,0.1),transparent_70%)] pointer-events-none"></div>

      {/* Title */}
      <h2 className="text-5xl md:text-6xl font-bold mb-4 leading-tight">
        {t.title}
      </h2>

      {/* Subtitle */}
      <p className="text-gray-600 max-w-2xl text-lg mb-8">{t.subtitle}</p>

      {/* ₹0 Brokerage Section */}
      <div className="mb-6">
        <p className="text-2xl md:text-3xl font-bold text-gray-900">
          {t.investText}
        </p>
        <p className="text-sm text-gray-600 mt-1">{t.openText}</p>
      </div>

      {/* Mobile Input */}
      <div className="w-full max-w-md mb-6 mx-auto">
        <div className="flex rounded-lg overflow-hidden border border-gray-300 shadow-sm bg-white">
          <span className="flex items-center px-3 text-gray-600 border-r border-gray-300 bg-gray-50">
            +91
          </span>
          <input
            type="tel"
            placeholder={t.inputPlaceholder}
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
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M5 12h14M12 5l7 7-7 7"
              />
            </svg>
          </button>
        </div>
      </div>

      {/* Info Badges */}
      <div className="flex flex-col sm:flex-row items-center justify-center gap-4 text-sm text-gray-700">
        <div className="flex items-center gap-2">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-5 w-5 text-[#34C759]"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
            />
          </svg>
          {t.users}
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
          {t.rating}
        </div>
      </div>
    </section>
  );
}
