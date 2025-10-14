"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

export default function FaqSection({ selectedLang }) {
  const translations = {
    English: {
      header: {
        title: "Frequently Asked Questions",
        subtitle: "Questions on your mind? Don’t worry, we have the answers!",
      },
      faqs: [
        {
          q: "Is TradeX a safe & trusted broking platform?",
          a: "Yes, TradeX is a SEBI-registered broker and complies with all regulations to keep your investments safe.",
        },
        {
          q: "How much time does it take to open a TradeX Account?",
          a: "It usually takes just a few minutes to complete KYC and open your account.",
        },
        {
          q: "What documents are required to open a corporate demat account?",
          a: "You'll need your PAN, Aadhaar, bank proof, company documents, and authorized signatory details.",
        },
        {
          q: "What are the brokerage charges on TradeX?",
          a: "TradeX offers zero brokerage on delivery trades and flat charges on intraday & F&O trades.",
        },
        {
          q: "How to transfer shares from your current broker to TradeX?",
          a: "You can use the CDSL Easiest facility or submit a DIS slip to initiate the transfer.",
        },
      ],
    },
    Hindi: {
      header: {
        title: "अक्सर पूछे जाने वाले प्रश्न",
        subtitle: "आपके मन में सवाल हैं? चिंता न करें, हमारे पास जवाब हैं!",
      },
      faqs: [
        {
          q: "क्या TradeX सुरक्षित और विश्वसनीय ब्रोकिंग प्लेटफॉर्म है?",
          a: "हाँ, TradeX एक SEBI-पंजीकृत ब्रोकर है और आपके निवेश को सुरक्षित रखने के लिए सभी नियमों का पालन करता है।",
        },
        {
          q: "TradeX खाता खोलने में कितना समय लगता है?",
          a: "आमतौर पर KYC पूरी करने और खाता खोलने में कुछ ही मिनट लगते हैं।",
        },
        {
          q: "कॉर्पोरेट डिमैट खाता खोलने के लिए किन दस्तावेज़ों की आवश्यकता होती है?",
          a: "आपको PAN, आधार, बैंक प्रमाण, कंपनी के दस्तावेज़ और अधिकृत हस्ताक्षरी की जानकारी की आवश्यकता होगी।",
        },
        {
          q: "TradeX पर ब्रोकरेज शुल्क क्या है?",
          a: "TradeX डिलीवरी ट्रेड पर शून्य ब्रोकरेज और इंट्राडे व F&O ट्रेड पर फ्लैट शुल्क प्रदान करता है।",
        },
        {
          q: "अपने मौजूदा ब्रोकर से TradeX में शेयर कैसे ट्रांसफर करें?",
          a: "आप CDSL Easiest सुविधा का उपयोग कर सकते हैं या DIS स्लिप जमा कर सकते हैं।",
        },
      ],
    },
    Marathi: {
      header: {
        title: "वारंवार विचारले जाणारे प्रश्न",
        subtitle: "तुमच्या मनात प्रश्न आहेत? काळजी करू नका, आमच्याकडे उत्तरं आहेत!",
      },
      faqs: [
        {
          q: "TradeX हा सुरक्षित आणि विश्वासार्ह ब्रोकिंग प्लॅटफॉर्म आहे का?",
          a: "होय, TradeX हा SEBI-नोंदणीकृत ब्रोकर आहे आणि तुमच्या गुंतवणुकीचे संरक्षण करण्यासाठी सर्व नियमांचे पालन करतो.",
        },
        {
          q: "TradeX खाते उघडण्यासाठी किती वेळ लागतो?",
          a: "KYC पूर्ण करून खाते उघडण्यासाठी सामान्यतः काहीच मिनिटे लागतात.",
        },
        {
          q: "कॉर्पोरेट डिमॅट खाते उघडण्यासाठी कोणती कागदपत्रे आवश्यक आहेत?",
          a: "आपल्याला PAN, आधार, बँक पुरावा, कंपनीची कागदपत्रे आणि अधिकृत स्वाक्षरी करणाऱ्याची माहिती द्यावी लागेल.",
        },
        {
          q: "TradeX वर ब्रोकरेज शुल्क किती आहे?",
          a: "TradeX डिलिव्हरी ट्रेडसाठी शून्य ब्रोकरेज आणि इंट्राडे व F&O ट्रेडसाठी फ्लॅट शुल्क आकारतो.",
        },
        {
          q: "सध्याच्या ब्रोकरकडून TradeX मध्ये शेअर्स कसे ट्रान्सफर करायचे?",
          a: "आपण CDSL Easiest सुविधा वापरू शकता किंवा DIS स्लिप जमा करू शकता.",
        },
      ],
    },
  };

  const t = translations[selectedLang] || translations.English;
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <section className="relative bg-white py-16 px-4 md:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mb-10"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
            {t.header.title}
          </h2>
          <p className="text-gray-600 text-base">{t.header.subtitle}</p>
        </motion.div>

        {/* FAQ List */}
        <div className="space-y-4">
          {t.faqs.map((faq, i) => (
            <div key={i} className="border-b border-gray-200 pb-4">
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full flex justify-between items-center text-left focus:outline-none"
              >
                <span className="text-gray-900 font-medium">{faq.q}</span>
                <motion.div
                  animate={{ rotate: openIndex === i ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <ChevronDown className="w-5 h-5 text-gray-500" />
                </motion.div>
              </button>

              <AnimatePresence initial={false}>
                {openIndex === i && (
                  <motion.div
                    key="content"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <p className="text-gray-600 text-sm mt-3">{faq.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
