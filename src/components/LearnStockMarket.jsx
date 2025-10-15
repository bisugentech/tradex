"use client";
import { motion } from "framer-motion";
import Link from "next/link";

export default function LearnStockMarket({ selectedLang }) {
  const translations = {
    English: {
      preTitle: "Learn & Grow",
      title: <>Learn About the <span className="text-[#00C16A]">Stock Market</span></>,
      description:
        "The Stock Market is where companies raise capital and investors buy and sell shares. Stocks represent ownership in a company and can help you grow your wealth over time.",
      button: "Know More",
      href: "/stock-market",
    },
    Hindi: {
      preTitle: "सीखें और बढ़ें",
      title: <>स्टॉक मार्केट के बारे में <span className="text-[#00C16A]">जानें</span></>,
      description:
        "स्टॉक मार्केट वह जगह है जहाँ कंपनियाँ पूंजी जुटाती हैं और निवेशक शेयर खरीदते और बेचते हैं। स्टॉक्स कंपनी में हिस्सेदारी का प्रतिनिधित्व करते हैं और समय के साथ आपकी संपत्ति बढ़ा सकते हैं।",
      button: "अधिक जानें",
      href: "/stock-market",
    },
    Marathi: {
      preTitle: "शिका आणि वाढा",
      title: <>स्टॉक मार्केटबद्दल <span className="text-[#00C16A]">शिका</span></>,
      description:
        "स्टॉक मार्केट ही अशी जागा आहे जिथे कंपन्या भांडवल उभारतात आणि गुंतवणूकदार शेअर्स विकत घेतात आणि विकतात. शेअर्स कंपनीत मालकी दर्शवतात आणि वेळोवेळी आपली संपत्ती वाढवू शकतात.",
      button: "अधिक जाणून घ्या",
      href: "/stock-market",
    },
  };

  const t = translations[selectedLang] || translations.English;

  return (
    <section className="relative bg-white/90 backdrop-blur-sm py-16 px-4 md:px-8">
      <div className="max-w-3xl mx-auto text-center">
        <motion.span
          className="text-xs font-semibold text-[#00C16A] uppercase tracking-widest mb-2 block"
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          {t.preTitle}
        </motion.span>

        <motion.h2
          className="text-3xl md:text-4xl font-bold text-gray-900 mb-4"
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          {t.title}
        </motion.h2>

        <motion.p
          className="text-gray-600 text-base mb-6"
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
        >
          {t.description}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <Link
            href={t.href}
            className="inline-block bg-gradient-to-r from-[#00C16A] to-[#00A855] text-white font-semibold py-3 px-8 rounded-full shadow-md hover:shadow-lg transition-all duration-300 text-sm"
          >
            {t.button}
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
