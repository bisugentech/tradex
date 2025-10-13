"use client";
import Image from "next/image";
import { useState } from "react";
import { Edit2, LogOut, Settings } from "lucide-react";

export default function UserPage() {
  const [editing, setEditing] = useState(false);

  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      <div className="bg-white rounded-xl shadow p-6 max-w-5xl mx-auto">
        {/* Profile Header */}
        <div className="flex items-center justify-between border-b pb-5">
          <div className="flex items-center gap-6">
            <Image
              src="/profile.png"
              alt="User Profile"
              width={80}
              height={80}
              className="rounded-full border"
            />
            <div>
              <h2 className="text-2xl font-semibold text-gray-900">
                John Doe
              </h2>
              <p className="text-gray-600">johndoe@example.com</p>
              <p className="text-gray-500 text-sm">+91 98765 43210</p>
            </div>
          </div>
          <button
            onClick={() => setEditing(!editing)}
            className="flex items-center gap-2 text-sm px-3 py-2 border border-gray-300 rounded-md hover:bg-gray-100 transition"
          >
            <Edit2 size={16} /> Edit Profile
          </button>
        </div>

        {/* Account Overview Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-6">
          <div className="bg-gray-50 border rounded-lg p-4 text-center">
            <h3 className="text-gray-500 text-sm">Portfolio Value</h3>
            <p className="text-xl font-semibold mt-1">₹2,45,000</p>
            <p className="text-green-500 text-sm mt-1">+5.3% (Last Month)</p>
          </div>
          <div className="bg-gray-50 border rounded-lg p-4 text-center">
            <h3 className="text-gray-500 text-sm">Total Investments</h3>
            <p className="text-xl font-semibold mt-1">₹1,80,000</p>
            <p className="text-green-500 text-sm mt-1">Active SIPs: 3</p>
          </div>
          <div className="bg-gray-50 border rounded-lg p-4 text-center">
            <h3 className="text-gray-500 text-sm">Available Balance</h3>
            <p className="text-xl font-semibold mt-1">₹12,580</p>
            <p className="text-gray-500 text-sm mt-1">as of Today</p>
          </div>
        </div>

        {/* Personal Info */}
        <div className="mt-8">
          <h3 className="text-lg font-semibold text-gray-800 border-b pb-2 mb-4">
            Personal Information
          </h3>
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <p className="text-gray-600 text-sm">Full Name</p>
              <p className="font-medium text-gray-800">John Doe</p>
            </div>
            <div>
              <p className="text-gray-600 text-sm">Email Address</p>
              <p className="font-medium text-gray-800">johndoe@example.com</p>
            </div>
            <div>
              <p className="text-gray-600 text-sm">Mobile Number</p>
              <p className="font-medium text-gray-800">+91 98765 43210</p>
            </div>
            <div>
              <p className="text-gray-600 text-sm">PAN</p>
              <p className="font-medium text-gray-800">ABCDE1234F</p>
            </div>
          </div>
        </div>

        {/* Bank & KYC */}
        <div className="mt-8">
          <h3 className="text-lg font-semibold text-gray-800 border-b pb-2 mb-4">
            Bank & KYC Details
          </h3>
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <p className="text-gray-600 text-sm">Bank Name</p>
              <p className="font-medium text-gray-800">HDFC Bank</p>
            </div>
            <div>
              <p className="text-gray-600 text-sm">Account Number</p>
              <p className="font-medium text-gray-800">XXXXXX9821</p>
            </div>
            <div>
              <p className="text-gray-600 text-sm">IFSC Code</p>
              <p className="font-medium text-gray-800">HDFC0001234</p>
            </div>
            <div>
              <p className="text-gray-600 text-sm">KYC Status</p>
              <p className="font-medium text-green-600">Verified ✅</p>
            </div>
          </div>
        </div>

        {/* Preferences / Settings */}
        <div className="mt-8">
          <h3 className="text-lg font-semibold text-gray-800 border-b pb-2 mb-4 flex items-center gap-2">
            <Settings size={18} /> Preferences & Settings
          </h3>
          <div className="space-y-3">
            <label className="flex items-center gap-2">
              <input type="checkbox" defaultChecked className="accent-green-600" />
              <span className="text-gray-700 text-sm">Email notifications for trades</span>
            </label>
            <label className="flex items-center gap-2">
              <input type="checkbox" className="accent-green-600" />
              <span className="text-gray-700 text-sm">Enable 2FA security</span>
            </label>
            <label className="flex items-center gap-2">
              <input type="checkbox" defaultChecked className="accent-green-600" />
              <span className="text-gray-700 text-sm">Show portfolio insights</span>
            </label>
          </div>
        </div>

        {/* Logout */}
        <div className="mt-10 flex justify-end">
          <button className="flex items-center gap-2 text-red-600 font-medium hover:underline">
            <LogOut size={18} /> Logout
          </button>
        </div>
      </div>
    </div>
  );
}
