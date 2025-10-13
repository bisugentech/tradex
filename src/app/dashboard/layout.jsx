import React from "react";
import Navbar from "../../components/navbar";

export const metadata = {
  title: "Dashboard",
};

export default function DashboardLayout({ children }) {
  return (
    <div className="flex flex-col min-h-screen w-screen bg-gray-100">
      {/* Top Navbar */}
      <Navbar />
      {/* Main content */}
      <main className="flex-1">{children}</main>
    </div>
  );
}
