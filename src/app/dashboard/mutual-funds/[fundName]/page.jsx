"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import {
  LineChart,
  Line,
  ResponsiveContainer,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";

export default function MutualFundDetails() {
  const { fundName } = useParams();

  // Dummy chart data
  const data = [
    { month: "Jan", value: 100 },
    { month: "Feb", value: 105 },
    { month: "Mar", value: 108 },
    { month: "Apr", value: 112 },
    { month: "May", value: 120 },
    { month: "Jun", value: 118 },
    { month: "Jul", value: 124 },
    { month: "Aug", value: 130 },
    { month: "Sep", value: 132 },
    { month: "Oct", value: 138 },
  ];

  // Dummy fund data (you can replace later with API)
  const fund = {
    name: fundName.replace(/-/g, " "),
    category: "Equity",
    fundSize: "₹38,500 Cr",
    expenseRatio: "0.68%",
    risk: "Moderate Risk",
    return3Y: "18.5%",
  };

  const [investmentType, setInvestmentType] = useState("monthly");
  const [amount, setAmount] = useState(5000);
  const [years, setYears] = useState(5);
  const expectedReturnRate = 12;

  const calculateReturns = () => {
    const monthlyRate = expectedReturnRate / 12 / 100;
    const months = years * 12;
    let totalInvestment = 0;
    let maturity = 0;

    if (investmentType === "monthly") {
      totalInvestment = amount * months;
      maturity = amount * ((Math.pow(1 + monthlyRate, months) - 1) / monthlyRate) * (1 + monthlyRate);
    } else {
      totalInvestment = amount;
      maturity = amount * Math.pow(1 + expectedReturnRate / 100, years);
    }

    return { totalInvestment, maturity, gain: maturity - totalInvestment };
  };

  const { totalInvestment, maturity, gain } = calculateReturns();

  return (
    <div className="p-6 bg-gray-50 min-h-screen space-y-8">
      {/* HEADER */}
      <div className="bg-white rounded-2xl shadow p-6 flex justify-between items-start">
        <div>
          <h2 className="text-2xl font-semibold text-gray-800 capitalize">
            {fund.name}
          </h2>
          <p className="text-gray-500 text-sm mt-1">
            Category: {fund.category} | Fund Size: {fund.fundSize} | Expense Ratio: {fund.expenseRatio}
          </p>
          <div className="mt-3 flex items-center gap-3">
            <span className="px-2 py-1 bg-green-100 text-green-700 rounded-md text-sm font-medium">
              3Y Return: {fund.return3Y}
            </span>
            <span className="px-2 py-1 bg-yellow-100 text-yellow-700 rounded-md text-sm font-medium">
              {fund.risk}
            </span>
          </div>
        </div>
        <button className="px-4 py-2 bg-green-600 text-white rounded-lg font-medium hover:bg-green-700">
          Invest Now
        </button>
      </div>

      {/* CHART */}
      <div className="bg-white rounded-2xl shadow p-6">
        <h3 className="text-lg font-semibold mb-4">Performance</h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={data}>
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Line type="monotone" dataKey="value" stroke="#16a34a" strokeWidth={2} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* SIP + CALCULATOR */}
      <div className="bg-white rounded-2xl shadow p-6 grid md:grid-cols-2 gap-6">
        <div>
          <h3 className="text-lg font-semibold mb-4">Start Investing</h3>
          <div className="flex gap-3 mb-4">
            <button
              onClick={() => setInvestmentType("monthly")}
              className={`px-4 py-2 rounded-lg font-medium ${
                investmentType === "monthly"
                  ? "bg-green-600 text-white"
                  : "bg-gray-100 text-gray-700"
              }`}
            >
              Monthly SIP
            </button>
            <button
              onClick={() => setInvestmentType("one-time")}
              className={`px-4 py-2 rounded-lg font-medium ${
                investmentType === "one-time"
                  ? "bg-green-600 text-white"
                  : "bg-gray-100 text-gray-700"
              }`}
            >
              One-time
            </button>
          </div>

          <div className="space-y-3">
            <div>
              <label className="block text-gray-600 text-sm">Amount (₹)</label>
              <input
                type="number"
                value={amount}
                onChange={(e) => setAmount(Number(e.target.value))}
                className="w-full mt-1 border rounded-lg px-3 py-2"
              />
            </div>
            <div>
              <label className="block text-gray-600 text-sm">Years</label>
              <input
                type="number"
                value={years}
                onChange={(e) => setYears(Number(e.target.value))}
                className="w-full mt-1 border rounded-lg px-3 py-2"
              />
            </div>
          </div>
        </div>

        <div className="bg-green-50 rounded-lg p-4 flex flex-col justify-center">
          <h4 className="text-lg font-semibold mb-2">Estimated Returns</h4>
          <p className="text-gray-700">
            Invested:{" "}
            <span className="font-medium">₹{totalInvestment.toLocaleString()}</span>
          </p>
          <p className="text-gray-700">
            Expected Value:{" "}
            <span className="font-medium text-green-600">
              ₹{maturity.toLocaleString(undefined, { maximumFractionDigits: 0 })}
            </span>
          </p>
          <p className="text-gray-700">
            Gain:{" "}
            <span className="font-medium text-green-700">
              ₹{gain.toLocaleString(undefined, { maximumFractionDigits: 0 })}
            </span>
          </p>
        </div>
      </div>

      {/* PROS & CONS */}
      <div className="bg-white rounded-2xl shadow p-6">
        <h3 className="text-lg font-semibold mb-3">Pros & Cons</h3>
        <div className="flex flex-wrap gap-2">
          <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-medium">
            Consistent Performer
          </span>
          <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-medium">
            Low Expense Ratio
          </span>
          <span className="bg-red-100 text-red-700 px-3 py-1 rounded-full text-sm font-medium">
            Higher Drawdown During Bear Market
          </span>
        </div>
      </div>

      {/* HOLDINGS */}
      <div className="bg-white rounded-2xl shadow p-6">
        <h3 className="text-lg font-semibold mb-4">Top Holdings</h3>
        <table className="w-full text-sm">
          <thead className="border-b text-gray-500">
            <tr>
              <th className="text-left py-2 px-3">Company</th>
              <th className="text-right py-2 px-3">% of Assets</th>
            </tr>
          </thead>
          <tbody>
            {[
              ["HDFC Bank", "9.4%"],
              ["Infosys", "8.1%"],
              ["ICICI Bank", "6.3%"],
              ["Reliance Industries", "5.8%"],
              ["TCS", "5.4%"],
            ].map(([name, percent], i) => (
              <tr key={i} className="border-b last:border-none">
                <td className="py-2 px-3 text-gray-700">{name}</td>
                <td className="py-2 px-3 text-right text-gray-700">{percent}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* FUND ANALYSIS */}
      <div className="bg-white rounded-2xl shadow p-6">
        <h3 className="text-lg font-semibold mb-4">Fund Analysis</h3>
        <div className="grid md:grid-cols-3 gap-4 text-gray-700">
          <div>
            <p className="text-sm">Expense Ratio</p>
            <p className="font-medium text-lg">0.68%</p>
          </div>
          <div>
            <p className="text-sm">Fund Size</p>
            <p className="font-medium text-lg">₹38,500 Cr</p>
          </div>
          <div>
            <p className="text-sm">Turnover Ratio</p>
            <p className="font-medium text-lg">12%</p>
          </div>
        </div>
      </div>

      {/* FAQ */}
      <div className="bg-white rounded-2xl shadow p-6">
        <h3 className="text-lg font-semibold mb-3">FAQs</h3>
        <details className="border rounded-lg mb-2 p-3">
          <summary className="font-medium text-gray-800 cursor-pointer">
            Is Parag Parikh Flexi Cap Fund good for long-term investment?
          </summary>
          <p className="text-gray-600 mt-2">
            Yes, this fund has shown consistent long-term performance and is
            suitable for investors seeking moderate risk and good growth potential.
          </p>
        </details>
        <details className="border rounded-lg mb-2 p-3">
          <summary className="font-medium text-gray-800 cursor-pointer">
            What is the minimum SIP amount?
          </summary>
          <p className="text-gray-600 mt-2">You can start a SIP with just ₹500.</p>
        </details>
      </div>
    </div>
  );
}
