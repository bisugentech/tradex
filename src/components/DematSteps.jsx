"use client";
import { motion } from "framer-motion";
import Image from "next/image";

export default function DematSteps({ selectedLang }) {
  const translations = {
    English: {
      header: {
        preTitle: "Get Started",
        title: (
          <>
            Open Your <span className="text-[#00C16A]">Demat Account</span>
          </>
        ),
        subtitle: "in 4 Simple Steps",
      },
      steps: [
        { step: "01", title: "Download TradeX App", img: "/dnld.png", description: "Available on iOS & Android" },
        { step: "02", title: "Verify Mobile Number", img: "/icons/phone.png", description: "Quick OTP verification" },
        { step: "03", title: "Complete KYC", img: "/icons/kyc.png", description: "Fast & secure verification" },
        { step: "04", title: "eSign & Start Trading", img: "/icons/esign.png", description: "Begin in minutes" },
      ],
      cta: {
        button: "Start Your Journey",
        note: "Account opening is free • No hidden charges",
      },
    },
    Hindi: {
      header: {
        preTitle: "शुरू करें",
        title: (
          <>
            अपना <span className="text-[#00C16A]">डिमैट अकाउंट</span> खोलें
          </>
        ),
        subtitle: "4 सरल चरणों में",
      },
      steps: [
        { step: "01", title: "TradeX ऐप डाउनलोड करें", img: "/dnld.png", description: "iOS और Android पर उपलब्ध" },
        { step: "02", title: "मोबाइल नंबर सत्यापित करें", img: "/icons/phone.png", description: "त्वरित OTP सत्यापन" },
        { step: "03", title: "KYC पूरा करें", img: "/icons/kyc.png", description: "तेज़ और सुरक्षित सत्यापन" },
        { step: "04", title: "ई-साइन करें और ट्रेडिंग शुरू करें", img: "/icons/esign.png", description: "कुछ ही मिनटों में शुरू करें" },
      ],
      cta: {
        button: "अपना सफर शुरू करें",
        note: "खाता खोलना मुफ्त है • कोई छुपा शुल्क नहीं",
      },
    },
    Marathi: {
      header: {
        preTitle: "सुरू करा",
        title: (
          <>
            आपले <span className="text-[#00C16A]">डिमॅट खाते</span> उघडा
          </>
        ),
        subtitle: "4 सोप्या चरणांमध्ये",
      },
      steps: [
        { step: "01", title: "TradeX अॅप डाउनलोड करा", img: "/dnld.png", description: "iOS आणि Android वर उपलब्ध" },
        { step: "02", title: "मोबाईल नंबर सत्यापित करा", img: "/icons/phone.png", description: "त्वरित OTP पडताळणी" },
        { step: "03", title: "KYC पूर्ण करा", img: "/icons/kyc.png", description: "जलद आणि सुरक्षित पडताळणी" },
        { step: "04", title: "ई-साइन करा आणि ट्रेडिंग सुरू करा", img: "/icons/esign.png", description: "मिनिटात सुरू करा" },
      ],
      cta: {
        button: "आपला प्रवास सुरू करा",
        note: "खाते उघडणे मोफत आहे • लपलेले शुल्क नाही",
      },
    },
  };

  const t = translations[selectedLang] || translations.English;

  return (
    <section className="relative bg-white py-16 px-4 md:px-8">
      <div className="max-w-6xl mx-auto relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mb-10"
        >
          <span className="text-xs font-semibold text-[#00C16A] uppercase tracking-widest mb-2 block">
            {t.header.preTitle}
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">{t.header.title}</h2>
          <p className="text-gray-600 text-base">{t.header.subtitle}</p>
        </motion.div>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {t.steps.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              viewport={{ once: true }}
              className="bg-gray-50 rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-md hover:border-[#00C16A]/30 transition-all duration-300 text-center"
            >
              <div className="mx-auto mb-4 bg-[#00C16A]/10 rounded-full w-12 h-12 flex items-center justify-center text-[#00C16A] font-bold text-sm">
                {item.step}
              </div>
              <h4 className="text-gray-900 font-semibold text-base mb-1">{item.title}</h4>
              <p className="text-gray-500 text-sm">{item.description}</p>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-gradient-to-r from-[#00C16A] to-[#00A855] text-white font-semibold py-3 px-8 rounded-full shadow-md hover:shadow-lg transition-all duration-300 text-sm"
          >
            {t.cta.button}
          </motion.button>
          <p className="text-gray-500 text-xs mt-3">{t.cta.note}</p>
        </div>
      </div>
    </section>
  );
}
