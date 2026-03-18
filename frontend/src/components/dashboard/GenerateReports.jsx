import { BsArrowUpRight } from "react-icons/bs";
import { reportTypes } from "./mockData";

export default function GenerateReports() {
  return (
    <div className="bg-white rounded-[20px] p-5 shadow-sm flex flex-col gap-3 h-[300px]">

      {/* Header */}
      <div className="flex items-center justify-between">
        <p className="text-[14px] font-bold text-black uppercase tracking-[0.18em]">Generate Reports</p>
        <BsArrowUpRight className="text-[#F39C12] text-2xl" />
      </div>

      {/* Report List */}
      <div className="flex flex-col">
        <p className="text-[13px] font-semibold text-black-500 mb-1">Select Report Type</p>
        {reportTypes.map((r, i) => (
          <div key={r} className="flex items-center justify-between py-[5px] px-0.5">
            <span className={`text-[11px] font-medium ${i === 0 ? "text-black-800" : "text-black-500"}`}>{r}</span>
            <div className="w-[15px] h-[15px] rounded-[3px] bg-[#D1FAE5] flex items-center justify-center shrink-0">
              {i === 0 && <span className="text-black text-[9px] font-bold leading-none">✓</span>}
            </div>
          </div>
        ))}
      </div>

      {/* Buttons */}
      <div className="grid grid-cols-2 gap-2.5 mt-1">
        <button className="py-2 border-[1.5px] border-[#F39C12] text-[#F39C12] rounded-md text-[11px] font-bold">Share</button>
        <button className="py-2 bg-[#F39C12] text-white rounded-md text-[11px] font-semibold">Download</button>
      </div>

    </div>
  );
}