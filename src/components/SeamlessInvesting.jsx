"use client";
import Image from "next/image";
import { Percent } from "lucide-react";

export default function SeamlessInvesting({ selectedLang }) {
  const translations = {
    English: {
      heading: (
        <>
          Seamless <span className="text-[#34C759]">Investing</span>
        </>
      ),
      subtitle:
        "Experience effortless investing with TradeX. Access expert insights, modern tools, and automated features to grow your wealth smartly.",
      cards: [
        {
          title: "Zero Commission on Mutual Fund Investments/SIPs",
          desc: "Enjoy compounding returns on your SIPs and mutual funds with no extra costs.",
        },
        {
          title: "Portfolio Advisory",
          desc: "Get ready-to-invest, expert-built portfolios to make smarter investment decisions.",
        },
        {
          title: "24/7 Order Placement",
          desc: "Buy and sell stocks, bonds, and mutual funds anytime with our lightning-fast platform.",
        },
      ],
      badgeTitle: "Zero Commission",
      badgeDesc: "On Mutual Fund Investments/SIPs",
    },
    Hindi: {
      heading: (
        <>
          सहज <span className="text-[#34C759]">निवेश</span>
        </>
      ),
      subtitle:
        "TradeX के साथ बिना किसी परेशानी के निवेश का अनुभव करें। विशेषज्ञ इनसाइट्स, आधुनिक उपकरण और स्वचालित फीचर्स के साथ अपने धन को स्मार्टली बढ़ाएँ।",
      cards: [
        {
          title: "म्यूचुअल फंड निवेश/SIP पर कोई कमीशन नहीं",
          desc: "अपने SIP और म्यूचुअल फंड पर बिना अतिरिक्त लागत के कम्पाउंडिंग रिटर्न का आनंद लें।",
        },
        {
          title: "पोर्टफोलियो सलाहकार",
          desc: "स्मार्ट निवेश निर्णय लेने के लिए तैयार-निवेश, विशेषज्ञ-निर्मित पोर्टफोलियो प्राप्त करें।",
        },
        {
          title: "24/7 ऑर्डर प्लेसमेंट",
          desc: "हमारे तेज़ प्लेटफ़ॉर्म के साथ कभी भी स्टॉक्स, बॉन्ड्स और म्यूचुअल फंड खरीदें और बेचें।",
        },
      ],
      badgeTitle: "कोई कमीशन नहीं",
      badgeDesc: "म्यूचुअल फंड निवेश/SIP पर",
    },
    Marathi: {
      heading: (
        <>
          सहज <span className="text-[#34C759]">गुंतवणूक</span>
        </>
      ),
      subtitle:
        "TradeX सह सहज गुंतवणुकीचा अनुभव घ्या. विशेषज्ञ मार्गदर्शन, आधुनिक साधने आणि स्वयंचलित फीचर्स वापरून आपले संपत्ती स्मार्टली वाढवा.",
      cards: [
        {
          title: "म्युच्युअल फंड गुंतवणुकी/ SIP वर शून्य कमिशन",
          desc: "तुमच्या SIPs आणि म्युच्युअल फंडवर कोणताही अतिरिक्त खर्च न करता कंपाऊंडिंग रिटर्नचा आनंद घ्या.",
        },
        {
          title: "पोर्टफोलिओ सल्ला",
          desc: "स्मार्ट गुंतवणूक निर्णयांसाठी तयार-गुंतवणूक, विशेषज्ञ-निर्मित पोर्टफोलिओ मिळवा.",
        },
        {
          title: "24/7 ऑर्डर प्लेसमेंट",
          desc: "आमच्या जलद प्लॅटफॉर्मवर कुठेही स्टॉक्स, बॉण्ड्स आणि म्युच्युअल फंड खरेदी आणि विक्री करा.",
        },
      ],
      badgeTitle: "शून्य कमिशन",
      badgeDesc: "म्युच्युअल फंड गुंतवणुकी/ SIP वर",
    },
  };

  const t = translations[selectedLang] || translations.English;

  return (
    <section className="bg-white py-20 px-6">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        {/* LEFT: Mobile Mockup / Chart */}
        <div className="relative flex justify-center">
          <div className="w-[320px] md:w-[380px] rounded-3xl shadow-xl border border-gray-200 overflow-hidden">
            <Image
              src="https://images.unsplash.com/photo-1612010167108-3e6b327405f0?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1170"
              alt="Fund Details Preview"
              width={400}
              height={400}
              className="rounded-3xl"
            />
          </div>

          {/* Floating Badge */}
          <div className="absolute bottom-2 right-[-40px] bg-white border border-gray-100 rounded-2xl shadow-md px-4 py-3 flex items-center gap-2">
            <div className="p-2 bg-[#E8FFF0] rounded-full">
              <Percent className="text-[#34C759] w-5 h-5" />
            </div>
            <div>
              <p className="text-[#34C759] font-semibold text-sm">{t.badgeTitle}</p>
              <p className="text-gray-500 text-xs">{t.badgeDesc}</p>
            </div>
          </div>
        </div>

        {/* RIGHT: Text Content */}
        <div className="space-y-6">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">{t.heading}</h2>
          <p className="text-gray-600 leading-relaxed">{t.subtitle}</p>

          {/* Cards / Highlights */}
          <div className="space-y-4">
            {t.cards.map((card, idx) => (
              <div
                key={idx}
                className="hover:bg-[#F6FFF9] hover:border-[#CFFDD9] hover:rounded-xl p-2 hover:shadow-md hover:transition"
              >
                <h4 className="font-semibold text-[#1E1E1E]">{card.title}</h4>
                <p className="text-gray-600 text-sm mt-1">{card.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
