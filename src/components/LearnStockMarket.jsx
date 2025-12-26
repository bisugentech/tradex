"use client";
import { motion } from "framer-motion";
import Link from "next/link";

export default function LearnStockMarket({ selectedLang }) {
  const translations = {
    English: {
      preTitle: "Learn & Grow",
      title: <>Learn About the <span className="text-[#00C16A]">Personal Finance & Investing</span></>,
      description:
        "This comprehensive course is designed to help you manage, grow, and protect your money — covering everything from budgeting and savings to investing, insurance, retirement planning, and avoiding financial scams. It is a structured, practical program aligned with SEBI’s Financial Education framework, created specifically for everyday investors.",
      button: "Enroll Now",
       href: "https://sebi-course.vercel.app/",
    },

    Hindi: {
      preTitle: "सीखें और आगे बढ़ें",
      title: <>सीखें <span className="text-[#00C16A]">पर्सनल फाइनेंस और निवेश</span></>,
      description:
        "यह व्यापक कोर्स आपको अपने पैसे को सही तरीके से प्रबंधित करने, बढ़ाने और सुरक्षित रखने में मदद करता है। इसमें बजट बनाना, बचत, निवेश, बीमा, रिटायरमेंट योजना और वित्तीय धोखाधड़ी से बचाव जैसे विषय शामिल हैं। यह कोर्स SEBI के वित्तीय शिक्षा ढांचे के अनुसार बनाया गया है और आम निवेशकों के लिए व्यावहारिक रूप से डिजाइन किया गया है।",
      button: "नामांकन करें",
       href: "https://sebi-course.vercel.app/",
    },

    Marathi: {
      preTitle: "शिका आणि पुढे वाढा",
      title: <>शिका <span className="text-[#00C16A]">वैयक्तिक अर्थकारण आणि गुंतवणूक</span></>,
      description:
        "हा सर्वसमावेशक कोर्स तुम्हाला तुमचे पैसे योग्य पद्धतीने व्यवस्थापित करणे, वाढवणे आणि सुरक्षित ठेवणे शिकवतो. यात बजेटिंग, बचत, गुंतवणूक, विमा, निवृत्ती नियोजन आणि आर्थिक फसवणुकीपासून संरक्षण यांचा समावेश आहे. हा कोर्स SEBI च्या आर्थिक शिक्षण चौकटीशी सुसंगत असून सामान्य गुंतवणूकदारांसाठी व्यावहारिक पद्धतीने तयार करण्यात आला आहे.",
      button: "नोंदणी करा",
       href: "https://sebi-course.vercel.app/",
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
