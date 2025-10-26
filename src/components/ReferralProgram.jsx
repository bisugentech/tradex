"use client";
import { useState } from "react";
import { 
  Gift, 
  Users, 
  Share2, 
  Wallet,
  Copy,
  CheckCircle,
  TrendingUp,
  Target,
  Award,
  ArrowRight,
  Sparkles
} from "lucide-react";

export default function ReferralProgram({ selectedLang }) {
  const [copied, setCopied] = useState(false);
  const referralCode = "TRADEX2025";

  const translations = {
    English: {
      heading: (
        <>
          Refer & <span className="text-[#34C759]">Earn Rewards</span>
        </>
      ),
      subtitle: "Share TradeX with your friends and family. Earn unlimited rewards when they start investing. It's a win-win for everyone!",
      howItWorks: "How It Works",
      steps: [
        {
          title: "Share Your Link",
          desc: "Send your unique referral link to friends and family via WhatsApp, email, or social media.",
          icon: Share2
        },
        {
          title: "They Sign Up",
          desc: "Your friends register on TradeX using your referral link and complete their KYC verification.",
          icon: Users
        },
        {
          title: "Start Trading",
          desc: "When your friend makes their first trade, both of you receive instant rewards in your wallet.",
          icon: TrendingUp
        }
      ],
      rewards: {
        title: "Reward Structure",
        yourReward: "You Get",
        friendReward: "Your Friend Gets",
        perReferral: "per successful referral",
        unlimited: "Unlimited Earnings",
        unlimitedDesc: "No cap on how much you can earn. Refer more, earn more!"
      },
      benefits: [
        {
          title: "Instant Payouts",
          desc: "Rewards credited instantly to your trading account"
        },
        {
          title: "No Limits",
          desc: "Refer unlimited friends and earn continuously"
        },
        {
          title: "Track Progress",
          desc: "Monitor your referrals and earnings in real-time"
        }
      ],
      shareLink: "Share Your Referral Link",
      copyCode: "Copy Code",
      copied: "Copied!",
      referralCode: "Your Referral Code",
      startReferring: "Start Referring Now",
      stats: {
        totalEarned: "Total Earnings",
        activeReferrals: "Active Referrals",
        successRate: "Success Rate"
      }
    },
    Hindi: {
      heading: (
        <>
          रेफर करें और <span className="text-[#34C759]">पुरस्कार कमाएं</span>
        </>
      ),
      subtitle: "अपने दोस्तों और परिवार के साथ TradeX शेयर करें। जब वे निवेश शुरू करें तो असीमित पुरस्कार कमाएं। यह सभी के लिए फायदेमंद है!",
      howItWorks: "यह कैसे काम करता है",
      steps: [
        {
          title: "अपना लिंक शेयर करें",
          desc: "व्हाट्सएप, ईमेल या सोशल मीडिया के माध्यम से दोस्तों और परिवार को अपना अनूठा रेफरल लिंक भेजें।",
          icon: Share2
        },
        {
          title: "वे साइन अप करें",
          desc: "आपके दोस्त आपके रेफरल लिंक का उपयोग करके TradeX पर पंजीकरण करें और KYC सत्यापन पूरा करें।",
          icon: Users
        },
        {
          title: "ट्रेडिंग शुरू करें",
          desc: "जब आपका मित्र अपना पहला व्यापार करता है, तो आप दोनों को अपने वॉलेट में तत्काल पुरस्कार प्राप्त होते हैं।",
          icon: TrendingUp
        }
      ],
      rewards: {
        title: "पुरस्कार संरचना",
        yourReward: "आपको मिलेगा",
        friendReward: "आपके मित्र को मिलेगा",
        perReferral: "प्रति सफल रेफरल",
        unlimited: "असीमित कमाई",
        unlimitedDesc: "आप कितना कमा सकते हैं इसकी कोई सीमा नहीं। अधिक रेफर करें, अधिक कमाएं!"
      },
      benefits: [
        {
          title: "तत्काल भुगतान",
          desc: "पुरस्कार तुरंत आपके ट्रेडिंग खाते में जमा"
        },
        {
          title: "कोई सीमा नहीं",
          desc: "असीमित दोस्तों को रेफर करें और लगातार कमाएं"
        },
        {
          title: "प्रगति ट्रैक करें",
          desc: "अपने रेफरल और कमाई को रियल-टाइम में मॉनिटर करें"
        }
      ],
      shareLink: "अपना रेफरल लिंक शेयर करें",
      copyCode: "कोड कॉपी करें",
      copied: "कॉपी हो गया!",
      referralCode: "आपका रेफरल कोड",
      startReferring: "अभी रेफर करना शुरू करें",
      stats: {
        totalEarned: "कुल कमाई",
        activeReferrals: "सक्रिय रेफरल",
        successRate: "सफलता दर"
      }
    },
    Marathi: {
      heading: (
        <>
          रेफर करा आणि <span className="text-[#34C759]">बक्षिसे मिळवा</span>
        </>
      ),
      subtitle: "तुमच्या मित्र आणि कुटुंबासोबत TradeX शेअर करा. जेव्हा ते गुंतवणूक सुरू करतात तेव्हा अमर्यादित बक्षिसे मिळवा. हे सर्वांसाठी फायदेशीर आहे!",
      howItWorks: "हे कसे कार्य करते",
      steps: [
        {
          title: "तुमची लिंक शेअर करा",
          desc: "व्हाट्सअॅप, ईमेल किंवा सोशल मीडियाद्वारे मित्र आणि कुटुंबाला तुमची अनोखी रेफरल लिंक पाठवा.",
          icon: Share2
        },
        {
          title: "ते साइन अप करतात",
          desc: "तुमचे मित्र तुमच्या रेफरल लिंकचा वापर करून TradeX वर नोंदणी करतात आणि KYC पडताळणी पूर्ण करतात.",
          icon: Users
        },
        {
          title: "ट्रेडिंग सुरू करा",
          desc: "जेव्हा तुमचा मित्र पहिला ट्रेड करतो, तेव्हा तुम्हा दोघांना तुमच्या वॉलेटमध्ये त्वरित बक्षिसे मिळतात.",
          icon: TrendingUp
        }
      ],
      rewards: {
        title: "बक्षीस रचना",
        yourReward: "तुम्हाला मिळेल",
        friendReward: "तुमच्या मित्राला मिळेल",
        perReferral: "प्रति यशस्वी रेफरल",
        unlimited: "अमर्यादित कमाई",
        unlimitedDesc: "तुम्ही किती कमवू शकता याची कोणतीही मर्यादा नाही. अधिक रेफर करा, अधिक कमवा!"
      },
      benefits: [
        {
          title: "त्वरित पेआउट",
          desc: "बक्षिसे तुमच्या ट्रेडिंग खात्यात त्वरित जमा"
        },
        {
          title: "कोणतीही मर्यादा नाही",
          desc: "अमर्यादित मित्रांना रेफर करा आणि सतत कमवा"
        },
        {
          title: "प्रगती ट्रॅक करा",
          desc: "तुमचे रेफरल आणि कमाई रिअल-टाइममध्ये मॉनिटर करा"
        }
      ],
      shareLink: "तुमची रेफरल लिंक शेअर करा",
      copyCode: "कोड कॉपी करा",
      copied: "कॉपी झाले!",
      referralCode: "तुमचा रेफरल कोड",
      startReferring: "आता रेफर करणे सुरू करा",
      stats: {
        totalEarned: "एकूण कमाई",
        activeReferrals: "सक्रिय रेफरल",
        successRate: "यश दर"
      }
    }
  };

  const t = translations[selectedLang] || translations.English;

  const handleCopy = () => {
    navigator.clipboard.writeText(referralCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="bg-gradient-to-b from-gray-50 to-white py-20 px-6 relative overflow-hidden">
      {/* Background Decorations */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-[#34C759]/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#A8E063]/10 rounded-full blur-3xl"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-[#E8FFF0] px-4 py-2 rounded-full mb-4">
            <Gift className="w-5 h-5 text-[#34C759]" />
            <span className="text-sm font-medium text-[#34C759]">
              {selectedLang === "English" && "Limited Time Offer"}
              {selectedLang === "Hindi" && "सीमित समय का ऑफर"}
              {selectedLang === "Marathi" && "मर्यादित काळाची ऑफर"}
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            {t.heading}
          </h2>
          <p className="text-gray-600 max-w-3xl mx-auto leading-relaxed text-lg">
            {t.subtitle}
          </p>
        </div>

        {/* Reward Cards */}
        <div className="grid md:grid-cols-2 gap-6 mb-16 max-w-4xl mx-auto">
          <div className="bg-gradient-to-br from-[#34C759] to-[#2BA84A] rounded-2xl shadow-xl p-8 text-white relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16"></div>
            <div className="relative z-10">
              <Wallet className="w-12 h-12 mb-4" />
              <p className="text-white/90 text-sm mb-2">{t.rewards.yourReward}</p>
              <p className="text-5xl font-bold mb-2">₹500</p>
              <p className="text-white/80 text-sm">{t.rewards.perReferral}</p>
            </div>
          </div>

          <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl shadow-xl p-8 text-white relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16"></div>
            <div className="relative z-10">
              <Gift className="w-12 h-12 mb-4" />
              <p className="text-white/90 text-sm mb-2">{t.rewards.friendReward}</p>
              <p className="text-5xl font-bold mb-2">₹300</p>
              <p className="text-white/80 text-sm">{t.rewards.perReferral}</p>
            </div>
          </div>
        </div>

        {/* How It Works */}
        <div className="mb-16">
          <h3 className="text-3xl font-bold text-center text-gray-900 mb-12">
            {t.howItWorks}
          </h3>
          <div className="grid md:grid-cols-3 gap-8">
            {t.steps.map((step, idx) => {
              const Icon = step.icon;
              return (
                <div key={idx} className="relative">
                  <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-8 hover:shadow-xl transition-all hover:-translate-y-1">
                    <div className="absolute -top-4 -left-4 w-12 h-12 bg-[#34C759] text-white rounded-full flex items-center justify-center text-xl font-bold shadow-lg">
                      {idx + 1}
                    </div>
                    <div className="mb-4 p-4 bg-[#E8FFF0] rounded-xl w-fit">
                      <Icon className="w-8 h-8 text-[#34C759]" />
                    </div>
                    <h4 className="text-xl font-semibold text-gray-900 mb-3">
                      {step.title}
                    </h4>
                    <p className="text-gray-600 leading-relaxed">
                      {step.desc}
                    </p>
                  </div>
                  {idx < 2 && (
                    <div className="hidden md:block absolute top-1/2 -right-4 transform -translate-y-1/2 z-20">
                      <ArrowRight className="w-8 h-8 text-[#34C759]" />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Referral Code Section */}
        <div className="bg-white rounded-2xl shadow-xl border border-gray-200 p-8 md:p-12 mb-16">
          <div className="max-w-2xl mx-auto text-center">
            <Sparkles className="w-12 h-12 text-[#34C759] mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              {t.shareLink}
            </h3>
            <p className="text-gray-600 mb-8">
              {t.referralCode}
            </p>
            
            <div className="flex gap-3 items-center justify-center mb-6">
              <div className="flex-1 max-w-md bg-gray-50 border-2 border-gray-200 rounded-xl px-6 py-4 flex items-center justify-between">
                <code className="text-2xl font-bold text-[#34C759] tracking-wider">
                  {referralCode}
                </code>
                <button
                  onClick={handleCopy}
                  className="ml-4 p-2 bg-[#34C759] text-white rounded-lg hover:bg-[#2BA84A] transition"
                >
                  {copied ? (
                    <CheckCircle className="w-5 h-5" />
                  ) : (
                    <Copy className="w-5 h-5" />
                  )}
                </button>
              </div>
            </div>

            {copied && (
              <p className="text-[#34C759] font-medium flex items-center justify-center gap-2">
                <CheckCircle className="w-4 h-4" />
                {t.copied}
              </p>
            )}

            <button className="mt-6 bg-[#34C759] text-white px-8 py-4 rounded-xl font-semibold hover:bg-[#2BA84A] transition flex items-center gap-2 mx-auto shadow-lg">
              <Share2 className="w-5 h-5" />
              {t.startReferring}
            </button>
          </div>
        </div>

        {/* Benefits Grid */}
        <div className="grid md:grid-cols-3 gap-6 mb-16">
          {t.benefits.map((benefit, idx) => (
            <div
              key={idx}
              className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg hover:border-[#34C759] transition-all"
            >
              <div className="w-12 h-12 bg-[#E8FFF0] rounded-full flex items-center justify-center mb-4">
                <CheckCircle className="w-6 h-6 text-[#34C759]" />
              </div>
              <h4 className="font-semibold text-gray-900 mb-2 text-lg">
                {benefit.title}
              </h4>
              <p className="text-gray-600 text-sm">
                {benefit.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Stats Section */}
        <div className="bg-gradient-to-r from-gray-900 to-gray-800 rounded-2xl shadow-xl p-8 md:p-12 text-white">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div>
              <Award className="w-10 h-10 mx-auto mb-3 text-[#A8E063]" />
              <p className="text-white/80 text-sm mb-2">{t.stats.totalEarned}</p>
              <p className="text-4xl font-bold">₹2.5 Cr+</p>
            </div>
            <div>
              <Users className="w-10 h-10 mx-auto mb-3 text-[#A8E063]" />
              <p className="text-white/80 text-sm mb-2">{t.stats.activeReferrals}</p>
              <p className="text-4xl font-bold">50K+</p>
            </div>
            <div>
              <Target className="w-10 h-10 mx-auto mb-3 text-[#A8E063]" />
              <p className="text-white/80 text-sm mb-2">{t.stats.successRate}</p>
              <p className="text-4xl font-bold">85%</p>
            </div>
          </div>
        </div>

        {/* Unlimited Earnings Banner */}
        <div className="mt-12 bg-gradient-to-r from-[#A8E063] to-[#34C759] rounded-2xl shadow-xl p-8 text-center">
          <Sparkles className="w-12 h-12 text-white mx-auto mb-4" />
          <h3 className="text-3xl font-bold text-white mb-2">
            {t.rewards.unlimited}
          </h3>
          <p className="text-white/90 text-lg">
            {t.rewards.unlimitedDesc}
          </p>
        </div>
      </div>
    </section>
  );
}