"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export default function Header({ selectedLang, onLangChange, onLoginClick }) {
  const [showLangMenu, setShowLangMenu] = useState(false);
  const [showMoreMenu, setShowMoreMenu] = useState(false);
  const [showMobileMenu, setShowMobileMenu] = useState(false);

  const languages = [
    { label: "English", value: "English" },
    { label: "Marathi (मराठी)", value: "Marathi" },
    { label: "Hindi (हिंदी)", value: "Hindi" },
  ];

  // --- All Text Translations ---
  const translations = {
    English: {
      stocks: "Stocks",
      fno: "F&O",
      mutualFund: "Mutual Fund",
      more: "More",
      features: "Features",
      about: "About",
      pricing: "Pricing",
      contact: "Contact",
      login: "Login",
      openAccount: "Open Account",
    },
    Hindi: {
      stocks: "स्टॉक्स",
      fno: "F&O",
      mutualFund: "म्यूचुअल फंड",
      more: "अधिक",
      features: "विशेषताएँ",
      about: "हमारे बारे में",
      pricing: "मूल्य निर्धारण",
      contact: "संपर्क करें",
      login: "लॉगिन",
      openAccount: "खाता खोलें",
    },
    Marathi: {
      stocks: "स्टॉक्स",
      fno: "F&O",
      mutualFund: "म्युच्युअल फंड",
      more: "अधिक",
      features: "वैशिष्ट्ये",
      about: "आमच्याबद्दल",
      pricing: "किंमत",
      contact: "संपर्क",
      login: "लॉगिन",
      openAccount: "खाते उघडा",
    },
  };

  const t = translations[selectedLang] || translations.English;

  const handleLangSelect = (lang) => {
    onLangChange(lang);
    setShowLangMenu(false);
  };

  const moreMenuItems = [
    { label: t.features, href: "#features" },
    { label: t.about, href: "#about" },
    { label: t.pricing, href: "#pricing" },
    { label: t.contact, href: "#contact" },
  ];

  return (
    <header className="flex items-center justify-between px-4 md:px-8 py-4 border-b border-gray-200 bg-white sticky top-0 z-50 shadow-sm">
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

      {/* Desktop Navbar Links */}
      <nav className="hidden lg:flex items-center gap-6 text-sm">
        <Link href="/stocks" className="hover:text-[#34C759] transition font-medium">
          {t.stocks}
        </Link>
        <Link href="/fno" className="hover:text-[#34C759] transition font-medium">
          {t.fno}
        </Link>
        <Link href="/mutual-fund" className="hover:text-[#34C759] transition font-medium">
          {t.mutualFund}
        </Link>
        
        {/* More Dropdown */}
        <div 
          className="relative"
          onMouseEnter={() => setShowMoreMenu(true)}
          onMouseLeave={() => setShowMoreMenu(false)}
        >
          <button className="hover:text-[#34C759] transition font-medium flex items-center gap-1">
            {t.more}
            <svg 
              className={`w-4 h-4 transition-transform ${showMoreMenu ? 'rotate-180' : ''}`} 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>
          
          {showMoreMenu && (
            <div className="absolute top-full left-0 mt-2 w-48 bg-white border border-gray-200 rounded-lg shadow-lg">
              {moreMenuItems.map((item, index) => (
                <Link
                  key={index}
                  href={item.href}
                  className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-[#34C759] transition first:rounded-t-lg last:rounded-b-lg"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          )}
        </div>
      </nav>

      {/* Right Side Actions */}
      <div className="flex items-center gap-2 md:gap-4 relative">
        {/* Desktop Login/Account Buttons */}
        <button
          onClick={onLoginClick}
          className="hidden md:block px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-[#1E1E1E] hover:border-[#34C759] hover:text-[#34C759] transition"
        >
          {t.login}
        </button>
        <button
          onClick={onLoginClick}
          className="hidden md:block px-4 py-2 bg-[#34C759] rounded-lg text-sm font-medium text-[#1E1E1E] hover:bg-[#2EB94C] transition"
        >
          {t.openAccount}
        </button>

        {/* Language Selector */}
        <div
          onClick={() => setShowLangMenu(!showLangMenu)}
          className="cursor-pointer hover:opacity-80 transition relative"
        >
          <svg
            width="40"
            height="40"
            viewBox="0 0 40 40"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M21.3894 12.9307V11.1136H16.2139V12.9307H17.4631V16.3864H14.9159C14.6023 16.1377 14.2183 15.9808 13.764 15.9159C14.3048 15.7645 14.7212 15.4887 15.0133 15.0885C15.3053 14.6883 15.4513 14.207 15.4513 13.6445C15.4513 12.8225 15.1701 12.179 14.6077 11.7139C14.0452 11.238 13.2448 11 12.2065 11C11.4818 11 10.8545 11.1028 10.3245 11.3083V13.3687C10.9086 13.0983 11.4764 12.9631 12.028 12.9631C12.7852 12.9631 13.1637 13.2876 13.1637 13.9366C13.1637 14.6072 12.7148 14.9425 11.8171 14.9425H11.3142V16.8569H11.9794C12.5634 16.8569 12.9636 16.9597 13.1799 17.1652C13.4071 17.3707 13.5206 17.6465 13.5206 17.9926C13.5206 18.9012 13.0447 19.3555 12.0929 19.3555C11.3899 19.3555 10.6922 19.1716 10 18.8038V20.913C10.6814 21.1509 11.4169 21.2699 12.2065 21.2699C13.3746 21.2699 14.2507 20.9995 14.8348 20.4587C15.4297 19.9179 15.7271 19.2148 15.7271 18.3496V18.236H17.4631V22H19.767V12.9307H21.3894ZM13.002 23V25C13.0018 25.5046 13.1924 25.9906 13.5354 26.3605C13.8785 26.7305 14.3488 26.9572 14.852 26.995L15.002 27H18.002V29H15.002C13.9411 29 12.9237 28.5786 12.1735 27.8284C11.4234 27.0783 11.002 26.0609 11.002 25V23H13.002ZM26.002 18L26.002 18H26.0025L30.4025 29H28.2475L28.2475 29H28.247L27.046 26H22.9565L21.7575 29H19.6035L19.6035 29H19.603L24.002 18H26.002ZM23.7555 24L25.0022 20.8857L26.247 24H23.7555ZM25.002 11C26.0628 11 27.0802 11.4214 27.8304 12.1716C28.5805 12.9217 29.002 13.9391 29.002 15V17H27.002V15C27.002 14.4696 26.7912 13.9609 26.4162 13.5858C26.0411 13.2107 25.5324 13 25.002 13H23.002V11H25.002Z"
              fill="#111111"
            />
          </svg>

          {showLangMenu && (
            <div className="absolute top-full right-0 mt-2 w-40 bg-white border border-gray-200 rounded-lg shadow-lg z-50">
              {languages.map((lang) => (
                <button
                  key={lang.value}
                  onClick={() => handleLangSelect(lang.value)}
                  className={`block w-full text-left px-4 py-2 text-sm ${
                    selectedLang === lang.value
                      ? "text-[#34C759] font-medium"
                      : "text-gray-700"
                  } hover:bg-gray-50 transition first:rounded-t-lg last:rounded-b-lg`}
                >
                  {selectedLang === lang.value && "✔️ "} {lang.label}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Mobile Hamburger Menu */}
        <button
          onClick={() => setShowMobileMenu(!showMobileMenu)}
          className="lg:hidden p-2 hover:bg-gray-100 rounded-lg transition"
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            {showMobileMenu ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Menu */}
      {showMobileMenu && (
        <div className="lg:hidden absolute top-full left-0 right-0 bg-white border-b border-gray-200 shadow-lg">
          <nav className="flex flex-col p-4 gap-2">
            <Link
              href="/stocks"
              className="px-4 py-3 hover:bg-gray-50 hover:text-[#34C759] rounded-lg transition font-medium"
              onClick={() => setShowMobileMenu(false)}
            >
              {t.stocks}
            </Link>
            <Link
              href="/fno"
              className="px-4 py-3 hover:bg-gray-50 hover:text-[#34C759] rounded-lg transition font-medium"
              onClick={() => setShowMobileMenu(false)}
            >
              {t.fno}
            </Link>
            <Link
              href="/mutual-fund"
              className="px-4 py-3 hover:bg-gray-50 hover:text-[#34C759] rounded-lg transition font-medium"
              onClick={() => setShowMobileMenu(false)}
            >
              {t.mutualFund}
            </Link>
            
            <div className="border-t border-gray-200 my-2"></div>
            
            {moreMenuItems.map((item, index) => (
              <Link
                key={index}
                href={item.href}
                className="px-4 py-3 hover:bg-gray-50 hover:text-[#34C759] rounded-lg transition"
                onClick={() => setShowMobileMenu(false)}
              >
                {item.label}
              </Link>
            ))}
            
            <div className="border-t border-gray-200 my-2"></div>
            
            <button
              onClick={() => {
                onLoginClick();
                setShowMobileMenu(false);
              }}
              className="px-4 py-3 border border-gray-300 rounded-lg text-sm font-medium text-[#1E1E1E] hover:border-[#34C759] hover:text-[#34C759] transition"
            >
              {t.login}
            </button>
            <button
              onClick={() => {
                onLoginClick();
                setShowMobileMenu(false);
              }}
              className="px-4 py-3 bg-[#34C759] rounded-lg text-sm font-medium text-[#1E1E1E] hover:bg-[#2EB94C] transition"
            >
              {t.openAccount}
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}