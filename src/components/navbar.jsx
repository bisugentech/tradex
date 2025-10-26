"use client";
import Image from "next/image";
import Link from "next/link";
import { Bell, Search, X, Clock, CheckCircle2 } from "lucide-react";
import { usePathname, useRouter } from "next/navigation";
import { useState, useRef, useEffect } from "react";

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [showNotifications, setShowNotifications] = useState(false);
  const [notifications, setNotifications] = useState([
    { id: 1, title: "Order Executed", message: "Your buy order for Tata Motors (₹880) was successfully executed.", time: "2 hours ago", read: false },
    { id: 2, title: "SIP Reminder", message: "Your SIP for SBI Bluechip Fund is scheduled tomorrow.", time: "1 day ago", read: false },
    { id: 3, title: "Price Alert Triggered", message: "Infosys crossed your target price of ₹1,750.", time: "2 days ago", read: false },
  ]);

  const notificationRef = useRef(null);
  const unreadCount = notifications.filter((n) => !n.read).length;

  const navLinks = [
    { name: "Stocks", href: "/dashboard/stocks" },
    { name: "F&O", href: "/dashboard/fo" },
    { name: "Mutual Funds", href: "/dashboard/mutual-funds" },
  ];

  const sampleResults = {
    all: [
      { name: "Tata Communications Ltd.", type: "Stock" },
      { name: "SJVN Ltd.", type: "Stock" },
      { name: "SBI Gold Fund", type: "Mutual Fund" },
      { name: "Tata Motors Ltd.", type: "Stock" },
      { name: "Yes Bank Ltd.", type: "Stock" },
    ],
  };

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (notificationRef.current && !notificationRef.current.contains(e.target)) {
        setShowNotifications(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const markAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  return (
    <header className="w-full border-b border-gray-200 bg-white/80 backdrop-blur-lg relative z-50 shadow-sm transition-all duration-300">
      <div className="flex items-center justify-between px-8 py-4">
        {/* Left Section */}
        <div className="flex items-center gap-8">
          <div className="flex items-center gap-2 cursor-pointer hover:opacity-80 transition" onClick={() => router.push("/dashboard")}>
            <Image src="/logo.png" alt="TradeX Logo" width={34} height={34} className="rounded-full" />
            <span className="text-lg font-semibold text-gray-900 tracking-tight">TradeX</span>
          </div>

          <nav className="flex items-center gap-6">
            {navLinks.map((link) => {
              const isActive = pathname.startsWith(link.href);
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? "text-gray-900"
                      : "text-gray-600 hover:text-gray-900 hover:bg-gray-100/60 px-2 py-1 rounded-md"
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Right Section */}
        <div className="flex items-center gap-6 relative">
          {/* Search */}
          <div className="relative hidden sm:flex items-center cursor-pointer" onClick={() => setSearchOpen(true)}>
            <Search size={16} className="absolute left-3 text-gray-500" />
            <input
              type="text"
              placeholder="Search TradeX..."
              readOnly
              className="pl-9 pr-12 py-1.5 w-64 text-sm bg-gray-50/80 border border-gray-300 rounded-md text-gray-800 placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-emerald-500 transition"
            />
            <span className="absolute right-2 text-xs text-gray-500">Ctrl+K</span>
          </div>

          {/* Notifications */}
          <div className="relative" ref={notificationRef}>
            <button className="p-2 hover:bg-gray-100/60 rounded-full relative transition" onClick={() => setShowNotifications((p) => !p)}>
              <Bell size={18} className="text-gray-700" />
              {unreadCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 bg-emerald-500 text-white text-[10px] font-semibold rounded-full px-[5px] py-[1px] shadow-md animate-pulse">
                  {unreadCount}
                </span>
              )}
            </button>

            {showNotifications && (
              <div className="absolute right-0 mt-3 w-80 bg-white/95 border border-gray-200 rounded-xl shadow-xl animate-fadeIn">
                <div className="px-4 py-3 border-b border-gray-200 flex justify-between items-center">
                  <h3 className="font-semibold text-gray-900 text-sm">Notifications</h3>
                  {unreadCount > 0 && (
                    <button onClick={markAllRead} className="text-xs text-emerald-600 hover:text-emerald-700 flex items-center gap-1">
                      <CheckCircle2 size={12} /> Mark all as read
                    </button>
                  )}
                </div>

                <div className="max-h-80 overflow-y-auto scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-gray-100">
                  {notifications.map((n) => (
                    <div
                      key={n.id}
                      className={`px-4 py-3 border-b border-gray-100 last:border-0 cursor-pointer hover:bg-gray-50 transition ${
                        !n.read ? "bg-emerald-50/30" : ""
                      } rounded-md`}
                    >
                      <h4 className="text-sm font-semibold text-gray-900">{n.title}</h4>
                      <p className="text-xs text-gray-600 mt-0.5">{n.message}</p>
                      <div className="flex items-center gap-1 mt-1 text-xs text-gray-500">
                        <Clock size={12} /> {n.time}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="px-4 py-2 text-center text-sm text-emerald-600 hover:text-emerald-700 hover:underline cursor-pointer">
                  View all notifications
                </div>
              </div>
            )}
          </div>

          {/* Profile */}
          <Image
            src="/profile.png"
            alt="Profile"
            width={34}
            height={34}
            className="rounded-full cursor-pointer border border-gray-300 hover:scale-105 transition"
            onClick={() => router.push("/dashboard/user")}
          />
        </div>
      </div>

      {/* Search Modal */}
      {searchOpen && (
        <div className="fixed inset-0 h-full flex justify-center items-start pt-24 z-50 animate-fadeIn ">
          <div className="bg-white/95 border border-gray-200 rounded-2xl shadow-2xl w-[600px] max-w-[90%] p-5 relative animate-slideDown">
            <button className="absolute right-4 top-4 text-gray-500 hover:text-gray-900 transition" onClick={() => setSearchOpen(false)}>
              <X size={18} />
            </button>

            <div className="flex items-center gap-2 border border-gray-300 rounded-md px-3 py-2 bg-gray-50/80">
              <Search size={16} className="text-gray-500" />
              <input
                type="text"
                placeholder="Search TradeX..."
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="flex-1 bg-transparent outline-none text-sm text-gray-800"
              />
            </div>

            <div className="flex gap-2 mt-3">
              {["All", "Stocks", "F&O", "Mutual Funds", "ETF", "FAQs"].map((filter) => (
                <button key={filter} className="px-3 py-1.5 text-sm rounded-full bg-gray-100/80 hover:bg-gray-200/80 text-gray-700 transition">
                  {filter}
                </button>
              ))}
            </div>

            <div className="mt-4 space-y-2 max-h-72 overflow-y-auto">
              {sampleResults.all.map((item, idx) => (
                <div key={idx} className="flex items-center gap-3 hover:bg-gray-50 p-2 rounded-md cursor-pointer transition">
                  <span className="w-5 h-5 rounded-full bg-gray-300" />
                  <div>
                    <p className="text-sm font-medium text-gray-900">{item.name}</p>
                    <p className="text-xs text-gray-600">{item.type}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}