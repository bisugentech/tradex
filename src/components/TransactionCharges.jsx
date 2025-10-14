"use client";
import { IndianRupee, Percent } from "lucide-react";

export default function TransactionCharges({ selectedLang }) {
  // --- Translations ---
  const translations = {
    English: {
      heading: "Transaction Charges",
      charges: [
        {
          title: "Account Opening Charges",
          amount: "0",
          label: "AMC",
          desc: "No account maintenance charges for the first year",
        },
        {
          title: "Brokerage",
          amount: "0",
          label: "Brokerage",
          desc: "Equity Delivery, Intraday, F&O, Currencies & Commodities. For the first 30 days*, post which normal brokerage will be applicable",
        },
        {
          title: "Margin Trade Funding",
          amount: "0",
          label: "Interest",
          desc: "0% for borrowing up to ₹1 lac for the first 30 days",
        },
      ],
    },
    Hindi: {
      heading: "लेनदेन शुल्क",
      charges: [
        {
          title: "खाता खोलने का शुल्क",
          amount: "0",
          label: "AMC",
          desc: "पहले वर्ष के लिए कोई खाता रखरखाव शुल्क नहीं",
        },
        {
          title: "ब्रोकरेज",
          amount: "0",
          label: "ब्रोकरेज",
          desc: "इक्विटी डिलीवरी, इंट्राडे, F&O, करेंसी और कमोडिटीज़। पहले 30 दिनों के लिए*, उसके बाद सामान्य ब्रोकरेज लागू होगा",
        },
        {
          title: "मार्जिन ट्रेड फंडिंग",
          amount: "0",
          label: "ब्याज",
          desc: "पहले 30 दिनों के लिए ₹1 लाख तक उधार पर 0%",
        },
      ],
    },
    Marathi: {
      heading: "लेनदेन शुल्क",
      charges: [
        {
          title: "खाते उघडण्याचे शुल्क",
          amount: "0",
          label: "AMC",
          desc: "पहिल्या वर्षासाठी कोणतेही खाते देखभाल शुल्क नाही",
        },
        {
          title: "ब्रोकरेज",
          amount: "0",
          label: "ब्रोकरेज",
          desc: "इक्विटी डिलीवरी, इंट्राडे, F&O, चलन आणि कमोडिटीज. पहिल्या 30 दिवसांसाठी*, त्यानंतर सामान्य ब्रोकरेज लागू होईल",
        },
        {
          title: "मार्जिन ट्रेड फंडिंग",
          amount: "0",
          label: "व्याज",
          desc: "पहिल्या 30 दिवसांसाठी ₹1 लाखपर्यंत कर्जावर 0%",
        },
      ],
    },
  };

  const t = translations[selectedLang] || translations.English;

  return (
    <section className="bg-gray-50 py-16">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <h2 className="text-3xl font-bold text-gray-900 mb-12">{t.heading}</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {t.charges.map((c, idx) => (
            <div key={idx} className="flex flex-col items-center">
              <div className="flex items-center text-[#34C759] justify-center mb-3">
                {c.label === "Interest" || c.label === "व्याज" ? (
                  <Percent className="w-6 h-6 ml-1" />
                ) : (
                  <IndianRupee className="w-6 h-6" />
                )}
                <span className="text-6xl font-bold leading-none">{c.amount}</span>
                <span className="ml-1 font-semibold">{c.label}</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">{c.title}</h3>
              <p className="text-gray-600">{c.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
