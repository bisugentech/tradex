"use client";
import { motion } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import Image from "next/image";
import "swiper/css";
import "swiper/css/navigation";

export default function LatestNews({ selectedLang }) {
  const translations = {
    English: {
      title: "Latest News",
      subtitle: "Get the Latest Market News at Your Fingertips",
    },
    Hindi: {
      title: "ताज़ा समाचार",
      subtitle: "नवीनतम मार्केट न्यूज़ पाएं, बस एक क्लिक में",
    },
    Marathi: {
      title: "ताज्या बातम्या",
      subtitle: "नवीनतम मार्केट न्यूज आपल्या बोटांच्या टोकावर",
    },
  };

  const t = translations[selectedLang] || translations.English;

  const newsItems = [
    {
      id: 1,
      title:
        "LG Electronics India share price: Stock lists at 50% premium on NSE; here's how much investors made per lot",
      category: "Market News",
      image: "/news.png",
    },
    {
      id: 2,
      title:
        "Top gainers and losers on October 14: Dr Reddy's Labs, Tata Steel, Bajaj Finance shares fall over 1.9%; check full list",
      category: "Market News",
      image: "/news.png",
    },
    {
      id: 3,
      title:
        "Market Wrap, Oct 14: NIFTY50 ends at 25,145, SENSEX drops 297 points on weak global cues; Dr.Reddy’s, Tata Steel top losers",
      category: "Market News",
      image: "/news.png",
    },
    {
      id: 4,
      title:
        "IT sector leads market gains as global tech outlook improves; Infosys and TCS hit new highs",
      category: "Market News",
      image: "/news.png",
    },
    {
      id: 5,
      title:
        "RBI policy update: Key repo rate unchanged, focus on inflation control and liquidity management",
      category: "Market News",
      image: "/news.png",
    },
  ];

  return (
    <section className="relative bg-white py-16 px-4 md:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mb-10"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-[#00C16A] mb-2">
            {t.title}
          </h2>
          <p className="text-gray-600 text-base">{t.subtitle}</p>
        </motion.div>

        {/* Swiper Slider */}
        <Swiper
          modules={[Navigation, Autoplay]}
          spaceBetween={24}
          slidesPerView={1}
          navigation
          autoplay={{ delay: 4000, disableOnInteraction: false }}
          breakpoints={{
            640: { slidesPerView: 1 },
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
          className="!pb-10"
        >
          {newsItems.map((item, i) => (
            <SwiperSlide key={item.id}>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                viewport={{ once: true }}
                className="bg-white rounded-2xl shadow-sm hover:shadow-lg border border-gray-100 overflow-hidden h-full flex flex-col"
              >
                <div className="relative h-48 w-full">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="p-5 flex flex-col flex-grow">
                  <span className="text-xs uppercase text-gray-500 font-medium tracking-wider">
                    {item.category}
                  </span>
                  <h3 className="text-gray-900 font-semibold text-base mt-2 leading-snug line-clamp-3">
                    {item.title}
                  </h3>
                </div>
              </motion.div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
