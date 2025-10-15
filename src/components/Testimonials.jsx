"use client";
import { Swiper, SwiperSlide } from "swiper/react";
import 'swiper/css';
import 'swiper/css/navigation';
import { Navigation } from "swiper/modules"; // ✅ v12+ correct import
import Image from "next/image";

export default function Testimonials({ selectedLang }) {
  const translations = {
    English: "Don't take our word for it",
    Hindi: "हमारी बात न मानें",
    Marathi: "आपण आमच्या शब्दावर विश्वास ठेवू नका",
  };

  const heading = translations[selectedLang] || translations.English;

  const testimonials = [
    {
      name: "Subhankar Das",
      text: "Day by day upstox is improving this app just mind-blowing. very smooth and very user friendly for an option trader.",
      img: "/avatars/avatar1.png",
    },
    {
      name: "Debojit Raha",
      text: "Such a brilliant and user friendly interface for investors and traders both ... Best trading experience, I just can't imagine to shift in any other brokers.",
      img: "/avatars/avatar2.png",
    },
    {
      name: "Sumit",
      text: "Super smooth and friendly with new traders or investor. Keep updated with chart and maintain your dignity always as usual.",
      img: "/avatars/avatar3.png",
    },
    {
      name: "Jitendra Kumar",
      text: "One of the best apps for trading. UI is very smooth. Love about this app is executive, they deal any problem you face and resolve it. Thanks for making it.",
      img: "/avatars/avatar2.png",
    },
  ];

  return (
    <section className="py-16 bg-[#0d0f10]/10 backdrop-blur-sm overflow-visible">
      <div className="max-w-6xl mx-auto text-center mb-8">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-900">{heading}</h2>
      </div>

      <Swiper
        modules={[Navigation]} 
        spaceBetween={40}
        slidesPerView={3}
        centeredSlides
        loop
        navigation
        className="py-20 z-50 overflow-visible" // increased padding to prevent crop
        breakpoints={{
          640: { slidesPerView: 1 },
          768: { slidesPerView: 2 },
          1024: { slidesPerView: 3 },
        }}
      >
        {testimonials.map((item, idx) => (
          <SwiperSlide key={idx}>
            {({ isActive }) => (
              <div
                className={`bg-[#1a1d1f] rounded-2xl z-50 p-6 text-left shadow-md transition-transform duration-300 ${
                  isActive 
                    ? "-translate-y-4 border border-[#00C16A]/50 shadow-lg" 
                    : "border border-gray-800"
                }`}
              >
                <p className="text-gray-300 text-sm mb-4">{item.text}</p>
                <div className="flex items-center gap-3 mt-4">
                  <div className="w-10 h-10 rounded-full overflow-hidden border border-gray-700">
                    <Image src={item.img} alt={item.name} width={40} height={40} />
                  </div>
                  <span className="text-gray-100 font-semibold text-sm">{item.name}</span>
                </div>
              </div>
            )}
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}
