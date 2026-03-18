import { BsQuestionCircleFill, BsArrowUpRight } from "react-icons/bs";
import { tickets } from "./mockData";

export default function SupportTickets() {
  return (
    <div className="bg-white rounded-[20px] px-5 pt-4 pb-3 shadow-sm flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <p className="text-[10.5px] font-bold text-[#6B7280] uppercase tracking-[0.18em]">Support Tickets</p>
        <button className="text-[10px] font-bold text-[#22C55E] hover:underline">View All</button>
      </div>
      {tickets.map((t) => (
        <div key={t.id} className="flex items-center gap-2 rounded-xl px-2 py-1.5 hover:bg-gray-50 cursor-pointer">
          <div className="w-8 h-8 bg-[#1F2937] text-white rounded-full flex items-center justify-center shrink-0">
            <BsQuestionCircleFill className="text-sm" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-[9px] font-bold text-gray-400 leading-tight">#{t.id} {t.date}</p>
            <p className="text-[11px] font-bold text-gray-800 truncate leading-tight">{t.user} / {t.type}</p>
          </div>
          <div className="w-6 h-6 rounded-full border border-orange-200 flex items-center justify-center text-[#F59E0B] shrink-0">
            <BsArrowUpRight className="text-xs" />
          </div>
        </div>
      ))}
    </div>
  );
}