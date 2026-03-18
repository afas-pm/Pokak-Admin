import { useState } from "react";
import { recentOrders } from "./mockData";
import { FaCheck, FaExclamation, FaBan } from "react-icons/fa6";
import { MdDeliveryDining } from "react-icons/md";

const StatusIcon = ({ status }) => {
  const base = "w-8 h-8 rounded-full flex items-center justify-center text-white shrink-0";
  switch (status) {
    case "delivered": return <div className={`${base} bg-[#39DA8A]`}><FaCheck size={12} /></div>;
    case "warning":   return <div className={`${base} bg-[#FDAC41]`}><FaExclamation size={12} /></div>;
    case "delivery":  return <div className={`${base} bg-[#00CFDD]`}><MdDeliveryDining size={16} /></div>;
    case "cancelled": return <div className={`${base} bg-[#FF5B5C]`}><FaBan size={12} /></div>;
    default: return null;
  }
};

export default function RecentOrders() {
  const [activeTab, setActiveTab] = useState("recent");

  return (
    <div className="flex flex-col gap-3 w-full">

      {/* Tabs */}
      <div className="flex items-center w-full gap-3">
        {[
          { id: "recent", label: "RECENT ORDERS" },
          { id: "ontime", label: "ON-TIME DELIVERY" },
          { id: "updates", label: "DELIVERY UPDATES" },
        ].map(({ id, label }) => (
          <button key={id} onClick={() => setActiveTab(id)}
            className={`flex-1 px-4 py-2.5 rounded-[10px] text-[10px] font-semibold tracking-wider transition-all whitespace-nowrap
              ${activeTab === id
                ? "bg-[#D1FAE5] text-gray-700 border border-[#6EE7B7]"
                : "bg-white text-gray-500 shadow-sm border border-transparent"}`}>
            {label}
          </button>
        ))}
      </div>

      {/* Table */}
      <div className="bg-white rounded-[20px] shadow-sm overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-100">
              {["Order Id", "Name", "Amount", "Status"].map((h) => (
                <th key={h} className="text-left px-6 py-4 text-[12px] font-semibold text-gray-700">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {recentOrders.map((order, idx) => (
              <tr key={idx} className="border-b border-gray-50 hover:bg-gray-50/50 transition-colors">
                <td className="px-6 py-3 text-[12px] text-gray-400 font-medium">{order.id}</td>
                <td className="px-6 py-3 text-[12px] text-gray-700 font-medium">{order.name}</td>
                <td className="px-6 py-3 text-[12px] text-gray-700 font-medium">{order.amount}</td>
                <td className="px-6 py-3"><StatusIcon status={order.status} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

    </div>
  );
}