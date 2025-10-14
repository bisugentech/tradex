"use client";
import { useState } from "react";
import { Facebook, Twitter, Linkedin, Instagram } from "lucide-react";

export default function Footer({ selectedLang }) {
  const translations = {
    English: {
      aboutTitle: "About TradeX",
      aboutDesc:
        "TradeX is a modern investment platform helping you trade Stocks, F&O, Mutual Funds, and more with zero hassle.",
      quickLinksTitle: "Quick Links",
      quickLinks: ["Home", "Markets", "Portfolio", "Investments", "Contact"],
      resourcesTitle: "Resources",
      resources: ["Blog", "Help Center", "FAQ", "Terms & Conditions", "Privacy Policy"],
      contactTitle: "Contact",
      contactInfo: ["support@tradex.com", "+91 98765 43210", "Mumbai, India"],
      followUs: "Follow Us",
      copyright: "© 2025 TradeX. All rights reserved.",
    },
    Hindi: {
      aboutTitle: "TradeX के बारे में",
      aboutDesc:
        "TradeX एक आधुनिक निवेश प्लेटफ़ॉर्म है जो आपको स्टॉक्स, F&O, म्यूचुअल फंड्स और अधिक ट्रेड करने में मदद करता है।",
      quickLinksTitle: "त्वरित लिंक",
      quickLinks: ["होम", "मार्केट्स", "पोर्टफोलियो", "निवेश", "संपर्क"],
      resourcesTitle: "संसाधन",
      resources: ["ब्लॉग", "सहायता केंद्र", "अक्सर पूछे जाने वाले प्रश्न", "नियम और शर्तें", "गोपनीयता नीति"],
      contactTitle: "संपर्क करें",
      contactInfo: ["support@tradex.com", "+91 98765 43210", "मुंबई, भारत"],
      followUs: "हमें फॉलो करें",
      copyright: "© 2025 TradeX. सर्वाधिकार सुरक्षित।",
    },
    Marathi: {
      aboutTitle: "TradeX विषयी",
      aboutDesc:
        "TradeX हा एक आधुनिक गुंतवणूक प्लॅटफॉर्म आहे जो तुम्हाला शेअर्स, F&O, म्युच्युअल फंड्स आणि अधिक सहजपणे ट्रेड करण्यास मदत करतो.",
      quickLinksTitle: "त्वरित दुवे",
      quickLinks: ["मुख्यपृष्ठ", "मार्केट्स", "पोर्टफोलिओ", "गुंतवणूक", "संपर्क"],
      resourcesTitle: "संसाधने",
      resources: ["ब्लॉग", "सहाय्य केंद्र", "वारंवार विचारले जाणारे प्रश्न", "अटी व नियम", "गोपनीयता धोरण"],
      contactTitle: "संपर्क",
      contactInfo: ["support@tradex.com", "+91 98765 43210", "मुंबई, भारत"],
      followUs: "आमचा पाठपुरावा करा",
      copyright: "© 2025 TradeX. सर्व हक्क राखीव.",
    },
  };

  const t = translations[selectedLang] || translations.English;

  return (
    <footer className="bg-gray-900 text-gray-200 py-16 px-6">
      <div className="max-w-6xl mx-auto grid md:grid-cols-4 gap-8">
        {/* About */}
        <div>
          <h4 className="text-lg font-semibold text-white mb-4">{t.aboutTitle}</h4>
          <p className="text-gray-400 text-sm">{t.aboutDesc}</p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-lg font-semibold text-white mb-4">{t.quickLinksTitle}</h4>
          <ul className="space-y-2 text-gray-400 text-sm">
            {t.quickLinks.map((link, idx) => (
              <li key={idx} className="hover:text-[#34C759] transition-colors cursor-pointer">
                {link}
              </li>
            ))}
          </ul>
        </div>

        {/* Resources */}
        <div>
          <h4 className="text-lg font-semibold text-white mb-4">{t.resourcesTitle}</h4>
          <ul className="space-y-2 text-gray-400 text-sm">
            {t.resources.map((res, idx) => (
              <li key={idx} className="hover:text-[#34C759] transition-colors cursor-pointer">
                {res}
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="text-lg font-semibold text-white mb-4">{t.contactTitle}</h4>
          <ul className="space-y-2 text-gray-400 text-sm">
            {t.contactInfo.map((info, idx) => (
              <li key={idx}>{info}</li>
            ))}
          </ul>
          <p className="mt-4 text-gray-400 text-sm font-semibold">{t.followUs}</p>
          <div className="flex gap-4 mt-2">
            <Facebook className="w-5 h-5 hover:text-[#34C759] cursor-pointer transition-colors" />
            <Twitter className="w-5 h-5 hover:text-[#34C759] cursor-pointer transition-colors" />
            <Linkedin className="w-5 h-5 hover:text-[#34C759] cursor-pointer transition-colors" />
            <Instagram className="w-5 h-5 hover:text-[#34C759] cursor-pointer transition-colors" />
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="mt-12 border-t border-gray-700 pt-6 text-center text-gray-500 text-xs">
        {t.copyright}
      </div>
    </footer>
  );
}
