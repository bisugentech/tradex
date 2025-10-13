import React from "react";
import { CheckCircle, Clock, XCircle } from "lucide-react";

export default function StocksOrders() {
  const orders = [
    {
      name: "Tata Motors Ltd.",
      symbol: "TATAMOTORS",
      type: "BUY",
      qty: 10,
      price: 680,
      status: "Executed",
      time: "09:45 AM",
    },
    {
      name: "Infosys Ltd.",
      symbol: "INFY",
      type: "SELL",
      qty: 5,
      price: 1510,
      status: "Pending",
      time: "09:50 AM",
    },
    {
      name: "ITC Ltd.",
      symbol: "ITC",
      type: "BUY",
      qty: 20,
      price: 475,
      status: "Rejected",
      time: "09:30 AM",
    },
  ];

  const getStatusIcon = (status) => {
    switch (status) {
      case "Executed":
        return <CheckCircle className="text-green-600" size={16} />;
      case "Pending":
        return <Clock className="text-yellow-500" size={16} />;
      case "Rejected":
        return <XCircle className="text-red-500" size={16} />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="bg-white rounded-xl shadow-sm border overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 text-gray-500 border-b">
            <tr>
              <th className="text-left px-4 py-2">Company</th>
              <th className="text-left px-4 py-2">Order type</th>
              <th className="text-left px-4 py-2">Qty.</th>
              <th className="text-left px-4 py-2">Price</th>
              <th className="text-left px-4 py-2">Status</th>
              <th className="text-left px-4 py-2">Time</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order, i) => (
              <tr
                key={i}
                className="border-b hover:bg-gray-50 transition group"
              >
                <td className="px-4 py-3">
                  <div className="font-medium text-gray-800">{order.name}</div>
                  <div className="text-xs text-gray-500">{order.symbol}</div>
                </td>
                <td
                  className={`px-4 py-3 font-medium ${
                    order.type === "BUY" ? "text-green-600" : "text-red-500"
                  }`}
                >
                  {order.type}
                </td>
                <td className="px-4 py-3">{order.qty}</td>
                <td className="px-4 py-3">₹{order.price.toFixed(2)}</td>
                <td className="px-4 py-3 flex items-center gap-2">
                  {getStatusIcon(order.status)}
                  <span
                    className={`font-medium ${
                      order.status === "Executed"
                        ? "text-green-600"
                        : order.status === "Pending"
                        ? "text-yellow-600"
                        : "text-red-500"
                    }`}
                  >
                    {order.status}
                  </span>
                </td>
                <td className="px-4 py-3 text-gray-500">{order.time}</td>
              </tr>
            ))}
          </tbody>
        </table>

        {orders.length === 0 && (
          <div className="text-center text-gray-500 py-10 text-sm">
            You have no orders today
          </div>
        )}
      </div>
    </div>
  );
}
