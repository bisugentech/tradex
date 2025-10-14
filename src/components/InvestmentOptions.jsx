"use client";
import { motion } from "framer-motion";

export default function InvestmentOptions({ selectedLang }) {
  const translations = {
    English: {
      header: {
        preTitle: "Investment Options",
        title: (
          <>
            Choose Your <span className="text-[#00C16A]">Preferred Investment</span>
          </>
        ),
        subtitle: "Explore TradeX’s diverse range — from Stocks to Mutual Funds.",
      },
      investments: [
        { icon: "📊", title: "Stocks", description: "Own top companies and grow with the market." },
        { icon: "📢", title: "IPO", description: "Invest early in high-potential new ventures." },
        { icon: "📈", title: "F&O", description: "Manage risk and boost returns with F&O trading." },
        { icon: "🎯", title: "Mutual Funds", description: "Grow steadily with expert-managed portfolios." },
        { icon: "💧", title: "Commodities", description: "Trade gold, oil & metals to diversify risk." },
        { icon: "🏛️", title: "US Stocks", description: "Explore global markets and invest abroad." },
      ],
      cta: {
        button: "Explore All Investment Options",
        note: "Start investing today • Diversify your portfolio",
      },
    },
    Hindi: {
      header: {
        preTitle: "निवेश विकल्प",
        title: (
          <>
            अपना <span className="text-[#00C16A]">पसंदीदा निवेश</span> चुनें
          </>
        ),
        subtitle: "TradeX की विविध श्रृंखला का अन्वेषण करें — स्टॉक्स से म्यूचुअल फंड्स तक।",
      },
      investments: [
        { icon: "📊", title: "स्टॉक्स", description: "शीर्ष कंपनियों में स्वामित्व और बाजार के साथ बढ़ें।" },
        { icon: "📢", title: "आईपीओ", description: "उच्च संभावनाओं वाली नई कंपनियों में जल्दी निवेश करें।" },
        { icon: "📈", title: "F&O", description: "जोखिम प्रबंधित करें और F&O ट्रेडिंग से रिटर्न बढ़ाएँ।" },
        { icon: "🎯", title: "म्यूचुअल फंड्स", description: "विशेषज्ञ-निर्मित पोर्टफोलियो के साथ स्थिर वृद्धि।" },
        { icon: "💧", title: "कमोडिटीज़", description: "सोना, तेल और धातुओं में व्यापार करें और जोखिम को विविध बनाएं।" },
        { icon: "🏛️", title: "यूएस स्टॉक्स", description: "वैश्विक बाजारों का अन्वेषण करें और विदेश में निवेश करें।" },
      ],
      cta: {
        button: "सभी निवेश विकल्पों का अन्वेषण करें",
        note: "आज ही निवेश शुरू करें • अपने पोर्टफोलियो को विविध बनाएं",
      },
    },
    Marathi: {
      header: {
        preTitle: "गुंतवणूक पर्याय",
        title: (
          <>
            आपला <span className="text-[#00C16A]">पसंदीदा गुंतवणूक</span> निवडा
          </>
        ),
        subtitle: "TradeX च्या विविध पर्यायांचा शोध घ्या — स्टॉक्स पासून म्युच्युअल फंड्स पर्यंत.",
      },
      investments: [
        { icon: "📊", title: "स्टॉक्स", description: "टॉप कंपन्यांमध्ये मालकी मिळवा आणि मार्केटसह वाढवा." },
        { icon: "📢", title: "IPO", description: "उच्च संभाव्य असलेल्या नवीन उपक्रमांमध्ये लवकर गुंतवणूक करा." },
        { icon: "📈", title: "F&O", description: "जोखमीचे व्यवस्थापन करा आणि F&O ट्रेडिंगसह परतावा वाढवा." },
        { icon: "🎯", title: "म्युच्युअल फंड्स", description: "तज्ज्ञ-व्यवस्थापित पोर्टफोलिओसह स्थिर वाढ." },
        { icon: "💧", title: "कमोडिटीज", description: "सोने, तेल आणि धातूंचा व्यापार करून जोखीम विविध करा." },
        { icon: "🏛️", title: "यूएस स्टॉक्स", description: "जागतिक बाजारांचा शोध घ्या आणि परदेशात गुंतवणूक करा." },
      ],
      cta: {
        button: "सर्व गुंतवणूक पर्याय एक्सप्लोर करा",
        note: "आजच गुंतवणूक सुरू करा • आपल्या पोर्टफोलिओचे विविधीकरण करा",
      },
    },
  };

  const t = translations[selectedLang] || translations.English;

  return (
    <section className="relative bg-gradient-to-b from-gray-50 via-white to-gray-50 py-16 px-4 md:px-8 overflow-hidden">
      <div className="max-w-7xl mx-auto relative z-10">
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
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">{t.header.title}</h2>
          <p className="text-gray-600 text-base max-w-xl mx-auto">{t.header.subtitle}</p>
        </motion.div>

        {/* Investment Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {t.investments.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-lg hover:border-[#00C16A]/30 transition-all duration-300 p-6"
            >
              <div className="flex flex-col items-center text-center">
                <div className="text-3xl mb-4">{item.icon}</div>
                <h4 className="text-lg font-semibold text-gray-900 mb-2">{item.title}</h4>
                <p className="text-gray-500 text-sm leading-relaxed">{item.description}</p>
              </div>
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
