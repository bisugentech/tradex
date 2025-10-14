"use client";
import { motion } from "framer-motion";
import { Shield, Zap, WifiOff, Lock, Star, Users, Download } from "lucide-react";

export default function WhyTradeX({ selectedLang }) {
  const translations = {
    English: {
      header: "TradeX for Everyone",
      subheader: "#AppForSmartInvesting",
      features: [
        "Simple & Easy Interface",
        "Instant KYC*",
        "Low Network Trading",
        "2 Factor Security",
      ],
      readMore: "READ MORE →",
      legacyTitle: "LEGACY OF COMMITTED EXCELLENCE",
      legacySub:
        "Serving 3Cr+ happy customers over 25+ years. And the list keeps growing.",
      stats: [
        { value: "25+", label: "Years of Trust" },
        { value: "3Cr+", label: "Registered Users" },
        { value: "11000+", label: "Authorised Person" },
        { value: "4.4 Cr+", label: "App Downloads" },
      ],
    },
    Hindi: {
      header: "हर किसी के लिए TradeX",
      subheader: "#स्मार्टनिवेशकेलिएएप",
      features: [
        "सरल और आसान इंटरफ़ेस",
        "तुरंत KYC*",
        "कम नेटवर्क में ट्रेडिंग",
        "2 फैक्टर सुरक्षा",
      ],
      readMore: "और पढ़ें →",
      legacyTitle: "उत्कृष्टता की विरासत",
      legacySub:
        "25+ वर्षों में 3 करोड़+ खुश ग्राहकों की सेवा। और यह सूची बढ़ती जा रही है।",
      stats: [
        { value: "25+", label: "विश्वास के वर्ष" },
        { value: "3Cr+", label: "पंजीकृत उपयोगकर्ता" },
        { value: "11000+", label: "अधिकृत व्यक्ति" },
        { value: "4.4 Cr+", label: "ऐप डाउनलोड" },
      ],
    },
    Marathi: {
      header: "प्रत्येकासाठी TradeX",
      subheader: "#स्मार्टगुंतवणुकीसाठीजॲप",
      features: [
        "सोपे आणि सहज इंटरफेस",
        "त्वरित KYC*",
        "कमी नेटवर्कमध्ये ट्रेडिंग",
        "2 स्तर सुरक्षा",
      ],
      readMore: "अधिक वाचा →",
      legacyTitle: "उत्कृष्टतेची परंपरा",
      legacySub:
        "25+ वर्षांत 3 कोटी+ आनंदी ग्राहकांची सेवा. ही यादी सतत वाढत आहे.",
      stats: [
        { value: "25+", label: "विश्वासाची वर्षे" },
        { value: "3Cr+", label: "नोंदणीकृत वापरकर्ते" },
        { value: "11000+", label: "अधिकृत व्यक्ती" },
        { value: "4.4 Cr+", label: "ॲप डाउनलोड" },
      ],
    },
  };

  const t = translations[selectedLang] || translations.English;

  const featureIcons = [Shield, Zap, WifiOff, Lock];
  const statIcons = [Shield, Star, Users, Download];

  return (
    <section className="w-full bg-white pt-16 pb-0">
      {/* Top Feature Row */}
      <div className="max-w-6xl mx-auto px-4 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-bold text-gray-900 mb-2"
        >
          {t.header}
        </motion.h2>
        <p className="text-gray-600 text-base mb-6">{t.subheader}</p>

        {/* Feature Pills */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row justify-center items-center gap-4 md:gap-0 bg-white border rounded-xl shadow-sm divide-y md:divide-y-0 md:divide-x"
        >
          {t.features.map((feature, index) => {
            const Icon = featureIcons[index];
            return (
              <div
                key={index}
                className="flex items-center gap-2 px-6 py-3 w-full justify-center"
              >
                <Icon className="text-[#3B2E8C]" />
                <span className="font-semibold text-[#3B2E8C] text-sm text-center">
                  {feature}
                </span>
              </div>
            );
          })}
        </motion.div>

        <button className="mt-5 text-[#3B2E8C] text-sm font-medium hover:underline transition">
          {t.readMore}
        </button>
      </div>

      {/* Bottom Legacy Stats */}
      <div className="mt-12 bg-[#0F172A] text-white py-12">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-2xl md:text-3xl font-extrabold tracking-wide mb-2"
          >
            {t.legacyTitle}
          </motion.h3>
          <p className="text-gray-300 mb-10">{t.legacySub}</p>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {t.stats.map((stat, index) => {
              const Icon = statIcons[index];
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 + index * 0.1 }}
                  viewport={{ once: true }}
                  className="flex flex-col items-center"
                >
                  <Icon className="w-10 h-10 text-yellow-400 mb-2" />
                  <p className="text-2xl font-bold">{stat.value}</p>
                  <p className="text-sm text-gray-300">{stat.label}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
