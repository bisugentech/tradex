"use client";
import { LineChart, BarChart3, ShieldCheck } from "lucide-react";

// Feature Card Component
function FeatureCard({ icon, title, desc }) {
  return (
    <div className="bg-white rounded-2xl p-6 border border-gray-200 hover:border-[#34C759] transition-all duration-300 shadow-md hover:shadow-[#34C759]/10">
      <div className="mb-4">{icon}</div>
      <h4 className="text-lg font-semibold mb-2 text-[#1E1E1E]">{title}</h4>
      <p className="text-gray-600 text-sm leading-relaxed">{desc}</p>
    </div>
  );
}

// Features Section
export default function Features({ selectedLang }) {
  const translations = {
    English: {
      header: "Why Choose TradeX?",
      features: [
        {
          icon: <LineChart size={28} className="text-[#34C759]" />,
          title: "Advanced Analytics",
          desc: "Track live charts, insights, and portfolio performance in real-time with AI-powered analytics.",
        },
        {
          icon: <BarChart3 size={28} className="text-[#34C759]" />,
          title: "Smart Investing",
          desc: "Automated SIPs, investment recommendations, and goal tracking — all personalized for you.",
        },
        {
          icon: <ShieldCheck size={28} className="text-[#34C759]" />,
          title: "Secure & Reliable",
          desc: "End-to-end encryption with 2FA and multi-layered protection for all your trades.",
        },
      ],
    },
    Hindi: {
      header: "TradeX क्यों चुनें?",
      features: [
        {
          icon: <LineChart size={28} className="text-[#34C759]" />,
          title: "उन्नत एनालिटिक्स",
          desc: "AI-सक्षम एनालिटिक्स के साथ लाइव चार्ट, इनसाइट्स और पोर्टफोलियो प्रदर्शन ट्रैक करें।",
        },
        {
          icon: <BarChart3 size={28} className="text-[#34C759]" />,
          title: "स्मार्ट निवेश",
          desc: "स्वचालित SIPs, निवेश सिफारिशें और लक्ष्य ट्रैकिंग — सभी आपके लिए व्यक्तिगत।",
        },
        {
          icon: <ShieldCheck size={28} className="text-[#34C759]" />,
          title: "सुरक्षित और भरोसेमंद",
          desc: "2FA और बहु-स्तरीय सुरक्षा के साथ सभी ट्रेड्स के लिए एंड-टू-एंड एन्क्रिप्शन।",
        },
      ],
    },
    Marathi: {
      header: "TradeX का निवडावे?",
      features: [
        {
          icon: <LineChart size={28} className="text-[#34C759]" />,
          title: "प्रगत विश्लेषण",
          desc: "AI-सक्षम विश्लेषणासह रिअल-टाइममध्ये लाईव्ह चार्ट, अंतर्दृष्टी आणि पोर्टफोलिओ कार्यक्षमता ट्रॅक करा.",
        },
        {
          icon: <BarChart3 size={28} className="text-[#34C759]" />,
          title: "स्मार्ट गुंतवणूक",
          desc: "स्वयंचलित SIPs, गुंतवणूक शिफारसी आणि उद्दिष्ट ट्रॅकिंग — सर्व काही आपल्यासाठी वैयक्तिकृत.",
        },
        {
          icon: <ShieldCheck size={28} className="text-[#34C759]" />,
          title: "सुरक्षित आणि विश्वासार्ह",
          desc: "सर्व ट्रेडसाठी 2FA आणि बहु-स्तरीय संरक्षणासह एंड-टू-एंड एन्क्रिप्शन.",
        },
      ],
    },
  };

  const t = translations[selectedLang] || translations.English;

  return (
    <section id="features" className="py-24 px-6 bg-gray-50 border-t border-gray-200">
      <h3 className="text-center text-3xl font-bold mb-12 text-[#1E1E1E]">
        {t.header}
      </h3>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-10 max-w-6xl mx-auto">
        {t.features.map((feature, index) => (
          <FeatureCard
            key={index}
            icon={feature.icon}
            title={feature.title}
            desc={feature.desc}
          />
        ))}
      </div>
    </section>
  );
}
