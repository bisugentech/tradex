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
    {
      id: 1,
      title: "Order Executed",
      message: "Your buy order for Tata Motors (₹880) was successfully executed.",
      time: "2 hours ago",
      read: false,
    },
    {
      id: 2,
      title: "SIP Reminder",
      message: "Your SIP for SBI Bluechip Fund is scheduled tomorrow.",
      time: "1 day ago",
      read: false,
    },
    {
      id: 3,
      title: "Price Alert Triggered",
      message: "Infosys crossed your target price of ₹1,750.",
      time: "2 days ago",
      read: false,
    },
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

  // Close dropdown if clicked outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (notificationRef.current && !notificationRef.current.contains(event.target)) {
        setShowNotifications(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Mark all as read
  const markAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  return (
    <header className="w-full border-b bg-white relative z-50">
      <div className="flex items-center justify-between px-8 py-3">
        {/* Left Section */}
        <div className="flex items-center gap-8">
          <div className="flex items-center gap-2">
            <Image
              src="/logo.png"
              alt="App Logo"
              width={32}
              height={32}
              className="rounded-full"
            />
          </div>

          {/* Nav Links */}
          <nav className="flex items-center gap-6">
            {navLinks.map((link) => {
              const isActive = pathname.startsWith(link.href);
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`text-[15px] font-medium ${
                    isActive ? "text-gray-900 font-semibold" : "text-gray-500"
                  } hover:text-gray-900 transition`}
                >
                  {link.name}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Right Section */}
        <div className="flex items-center gap-5 relative">
          {/* Search Input */}
          <div
            className="relative hidden sm:flex items-center cursor-pointer"
            onClick={() => setSearchOpen(true)}
          >
            <Search
              size={16}
              className="absolute left-3 text-gray-400 pointer-events-none"
            />
            <input
              type="text"
              placeholder="Search Groww..."
              readOnly
              className="pl-9 pr-12 py-1.5 w-64 text-sm border border-gray-200 rounded-md outline-none cursor-pointer bg-gray-50"
            />
            <span className="absolute right-2 text-xs text-gray-400">
              Ctrl+K
            </span>
          </div>

          {/* 🔔 Notifications */}
          <div className="relative" ref={notificationRef}>
            <button
              className="p-2 hover:bg-gray-100 rounded-full relative"
              onClick={() => setShowNotifications((prev) => !prev)}
            >
              <Bell size={18} className="text-gray-700" />
              {unreadCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 bg-green-500 text-white text-[10px] font-semibold rounded-full px-[5px] py-[1px]">
                  {unreadCount}
                </span>
              )}
            </button>

            {/* Notification Dropdown */}
            {showNotifications && (
              <div className="absolute right-0 mt-3 w-80 bg-white shadow-xl rounded-xl border border-gray-100 overflow-hidden animate-fade-in">
                <div className="px-4 py-3 border-b flex justify-between items-center">
                  <h3 className="font-semibold text-gray-800 text-sm">
                    Notifications
                  </h3>
                  {unreadCount > 0 && (
                    <button
                      onClick={markAllRead}
                      className="text-xs text-blue-600 hover:text-blue-800 flex items-center gap-1"
                    >
                      <CheckCircle2 size={12} /> Mark all as read
                    </button>
                  )}
                </div>

                <div className="max-h-80 overflow-y-auto">
                  {notifications.map((n) => (
                    <div
                      key={n.id}
                      className={`px-4 py-3 border-b last:border-0 cursor-pointer hover:bg-gray-50 transition ${
                        !n.read ? "bg-gray-50" : ""
                      }`}
                    >
                      <h4 className="text-sm font-semibold text-gray-800">
                        {n.title}
                      </h4>
                      <p className="text-xs text-gray-600 mt-0.5">{n.message}</p>
                      <div className="flex items-center gap-1 mt-1 text-xs text-gray-400">
                        <Clock size={12} /> {n.time}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="px-4 py-2 text-center text-sm text-blue-600 hover:underline cursor-pointer">
                  View all notifications
                </div>
              </div>
            )}
          </div>

          {/* 👤 Profile */}
          <Image
            src="/profile.png"
            alt="Profile"
            width={32}
            height={32}
            className="rounded-full cursor-pointer"
            onClick={() => router.push("/dashboard/user")}
          />
        </div>
      </div>

      {/* 🔍 Search Modal */}
      {searchOpen && (
        <div className="fixed inset-0 bg-black/40 flex justify-center items-start pt-24 z-50">
          <div className="bg-white rounded-2xl shadow-xl w-[600px] max-w-[90%] p-4 relative">
            <button
              className="absolute right-4 top-4 text-gray-500 hover:text-black"
              onClick={() => setSearchOpen(false)}
            >
              <X size={18} />
            </button>

            {/* Search Input */}
            <div className="flex items-center gap-2 border border-gray-200 rounded-md px-3 py-2">
              <Search size={16} className="text-gray-400" />
              <input
                type="text"
                placeholder="Search Groww..."
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="flex-1 outline-none text-sm"
              />
            </div>

            {/* Filter Buttons */}
            <div className="flex gap-2 mt-3">
              {["All", "Stocks", "F&O", "Mutual Funds", "ETF", "FAQs"].map(
                (filter) => (
                  <button
                    key={filter}
                    className="px-3 py-1.5 text-sm rounded-full bg-gray-100 hover:bg-gray-200 text-gray-700"
                  >
                    {filter}
                  </button>
                )
              )}
            </div>

            {/* Results */}
            <div className="mt-4 space-y-2 max-h-72 overflow-y-auto">
              {sampleResults.all.map((item, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-3 hover:bg-gray-50 p-2 rounded-md cursor-pointer"
                >
                  <span className="w-5 h-5 rounded-full bg-gray-200" />
                  <div>
                    <p className="text-sm font-medium text-gray-900">
                      {item.name}
                    </p>
                    <p className="text-xs text-gray-500">{item.type}</p>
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
