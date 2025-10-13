"use client";
import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";


export default function LoginModal({ show, onClose }) {
  const [email, setEmail] = useState("");

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className="bg-white rounded-2xl shadow-2xl flex overflow-hidden w-[90%] max-w-3xl"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            {/* LEFT PANEL */}
            <div className="hidden md:flex flex-col justify-between p-8 w-1/2 bg-gradient-to-br from-[#34C759] to-[#00B37E] text-white relative">
              <div>
                <h2 className="text-3xl font-bold mb-4 leading-snug">
                  Simple, Free Investing.
                </h2>
                <p className="text-white/90 text-sm">
                  Start your investment journey with TradeX in just a few clicks.
                </p>
              </div>
              <div>
                <div className="flex items-center gap-2 mt-8">
                  <div className="w-8 h-[3px] bg-white rounded"></div>
                  <span className="font-medium">IPO</span>
                </div>
              </div>
            </div>

            {/* RIGHT PANEL */}
            <div className="flex flex-col justify-center items-center w-full md:w-1/2 p-8 relative">
              {/* Close Button */}
              <button
                onClick={onClose}
                className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
              >
                <X size={20} />
              </button>

              <h3 className="text-2xl font-semibold text-gray-800 mb-6">
                Welcome to <span className="text-[#34C759]">TradeX</span>
              </h3>

              {/* Google Button */}
              <button className="flex items-center justify-center gap-2 w-full border border-gray-300 rounded-lg py-3 hover:bg-gray-50 transition">
                <Image
                  src="/google.png"
                  alt="Google"
                  width={25}
                  height={25}
                />
                <span className="font-medium text-gray-700">
                  Continue with Google
                </span>
              </button>

              {/* Divider */}
              <div className="flex items-center gap-2 w-full my-6">
                <div className="flex-1 h-[1px] bg-gray-300" />
                <span className="text-gray-400 text-sm">or</span>
                <div className="flex-1 h-[1px] bg-gray-300" />
              </div>

              {/* Email Input */}
              <input
                type="email"
                placeholder="Your Email Address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full border-b border-gray-300 focus:border-[#34C759] outline-none py-2 mb-6 text-gray-700"
              />

              {/* Continue Button */}
              <button className="w-full py-3 bg-[#34C759] hover:bg-[#2EA84E] transition text-white rounded-lg font-semibold">
                Continue
              </button>

              <p className="text-xs text-gray-500 text-center mt-4 max-w-sm">
                By proceeding, I agree to{" "}
                <a href="#" className="text-[#34C759] hover:underline">
                  T&amp;C
                </a>
                ,{" "}
                <a href="#" className="text-[#34C759] hover:underline">
                  Privacy Policy
                </a>{" "}
                &amp;{" "}
                <a href="#" className="text-[#34C759] hover:underline">
                  Tariff Rates
                </a>
                .
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
