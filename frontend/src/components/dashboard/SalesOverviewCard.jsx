import { calendarDays } from "./mockData";
import { FiBox, FiDollarSign } from "react-icons/fi";
import { BsArrowUpRight } from "react-icons/bs";
import { IoTriangleSharp } from "react-icons/io5";
import { LuTriangleAlert } from "react-icons/lu";
import { HiOutlineUserGroup } from "react-icons/hi2";
import { PiShoppingCartSimpleBold } from "react-icons/pi";

const UpBadge = ({ color }) => (
  <span className={`flex items-center gap-0.5 ${color} text-xs font-bold`}>
    <IoTriangleSharp size={12} />5%
  </span>
);

const stats = [
  {
    bg: "bg-[#FEFCE8]", iconBg: "bg-[#FEF08A]", iconColor: "text-[#92400E]",
    icon: <HiOutlineUserGroup size={18} />, label: "Customers", value: "1K",
    badge: <UpBadge color="text-[#22C55E]" />,
  },
  {
    bg: "bg-[#F5F3FF]", iconBg: "bg-[#EDE9FE]", iconColor: "text-[#6D28D9]",
    icon: <PiShoppingCartSimpleBold size={18} />, label: "Total Orders", value: "800",
    badge: <span className="text-[#EF4444] text-[11px] font-bold">5%</span>,
  },
  {
    bg: "bg-[#FEE2E2]", iconBg: "bg-[#FECACA]", iconColor: "text-[#B91C1C]",
    icon: <FiBox size={16} />, label: "Inventory", value: "25",
    badge: <span className="bg-[#EF4444] text-white w-4 h-4 rounded flex items-center justify-center"><LuTriangleAlert size={9} /></span>,
  },
];

export default function SalesOverviewCard() {
  return (
    <div className="bg-white rounded-[20px] p-5 shadow-sm flex flex-col gap-3">

      {/* Calendar */}
      <div className="flex items-center justify-between">
        {calendarDays.map((d) => (
          <div key={d.day} className={`flex flex-col items-center gap-1 w-[42px] h-[68px] justify-center rounded-full ${d.active ? "bg-[#22C55E] shadow-md shadow-green-200" : "bg-[#F3F4F6]"}`}>
            <span className={`text-[9px] font-semibold uppercase tracking-wide ${d.active ? "text-white" : "text-gray-400"}`}>{d.day}</span>
            <div className={`w-[30px] h-[30px] rounded-full flex items-center justify-center text-[12px] font-bold ${d.active ? "bg-white text-gray-900 ring-2 ring-[#22C55E] ring-offset-1" : "bg-white text-gray-500"}`}>{d.date}</div>
          </div>
        ))}
      </div>

      {/* Total Sales */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <FiDollarSign className="text-[#22C55E]" size={15} />
          <span className="text-[12px] font-bold text-gray-700 uppercase tracking-widest">Total Sales</span>
        </div>
        <div className="flex items-center gap-1">
          <span className="text-[11px] font-medium text-gray-500">₹</span>
          <span className="text-[18px] font-bold text-gray-900 leading-none">90K</span>
          <UpBadge color="text-[#22C55E] ml-0.5" />
        </div>
      </div>

      {/* Stat Cards — short wide rectangles */}
      <div className="grid grid-cols-3 gap-2">
        {stats.map(({ bg, iconBg, iconColor, icon, label, value, badge }) => (
          <div key={label} className={`${bg} rounded-xl px-2.5 py-2 flex flex-col gap-1.5`}>
            <div className="flex items-center justify-between">
              <div className={`w-7 h-7 rounded-full ${iconBg} ${iconColor} flex items-center justify-center`}>{icon}</div>
              <BsArrowUpRight className="text-gray-400" size={10} />
            </div>
            <p className="text-[7.5px] font-bold text-gray-500 uppercase tracking-widest">{label}</p>
            <div className="flex items-center gap-1">
              <span className="text-[16px] font-bold text-gray-900 leading-none">{value}</span>
              {badge}
            </div>
          </div>
        ))}
      </div>

    </div>
  );
}