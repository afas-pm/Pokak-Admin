import { FaUsers, FaArrowRight } from "react-icons/fa";
import { HiOutlineShoppingCart } from "react-icons/hi";
import { BiPackage } from "react-icons/bi";
import { IoWarningSharp } from "react-icons/io5";

export default function TotalSalesCard() {
  return (
    <div className="bg-white rounded-[20px] p-5 shadow-sm">
      {/* Title row */}
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-2">
          <span className="text-[#10B981] text-[24px] font-bold leading-none pb-0.5">$</span>
          <span className="text-[12px] font-bold text-gray-700 uppercase tracking-widest pl-1">Total Sales</span>
        </div>
        <div className="flex items-baseline gap-1.5">
          <span className="text-[20px] font-bold text-gray-900 leading-none">₹ 90K</span>
          <span className="text-[#10B981] text-[10px] font-bold">▲ 5%</span>
        </div>
      </div>

      {/* 3 stat mini-cards */}
      <div className="grid grid-cols-3 gap-3">
        {/* Customers */}
        <div className="bg-[#FEF9C3] rounded-xl p-3 relative shadow-sm">
          <FaArrowRight className="absolute top-2 right-2 text-gray-500 text-[8px] -rotate-45" />
          <div className="w-8 h-8 bg-[#FDE047] bg-opacity-60 rounded-lg flex items-center justify-center mb-2">
            <FaUsers className="text-gray-700 text-[14px]" />
          </div>
          <p className="text-[9px] font-bold text-gray-600 uppercase tracking-wide leading-tight mb-1">Customers</p>
          <div className="flex items-baseline gap-1">
            <span className="text-[17px] font-bold text-gray-900 leading-none">1K</span>
            <span className="text-[#10B981] text-[9px] font-bold">▲ 5%</span>
          </div>
        </div>

        {/* Total Orders */}
        <div className="bg-[#F3E8FF] rounded-xl p-3 relative shadow-sm">
          <FaArrowRight className="absolute top-2 right-2 text-gray-500 text-[8px] -rotate-45" />
          <div className="w-8 h-8 bg-[#D8B4FE] bg-opacity-60 rounded-lg flex items-center justify-center mb-2">
            <HiOutlineShoppingCart className="text-gray-700 text-[15px]" />
          </div>
          <p className="text-[9px] font-bold text-gray-600 uppercase tracking-wide leading-tight mb-1">Total Orders</p>
          <div className="flex items-baseline gap-1">
            <span className="text-[17px] font-bold text-gray-900 leading-none">800</span>
            <span className="text-[#EF4444] text-[9px] font-bold">5%</span>
          </div>
        </div>

        {/* Inventory */}
        <div className="bg-[#FFE4E6] rounded-xl p-3 relative shadow-sm">
          <FaArrowRight className="absolute top-2 right-2 text-gray-500 text-[8px] -rotate-45" />
          <div className="w-8 h-8 bg-[#FDA4AF] bg-opacity-60 rounded-lg flex items-center justify-center mb-2">
            <BiPackage className="text-gray-700 text-[15px]" />
          </div>
          <p className="text-[9px] font-bold text-gray-600 uppercase tracking-wide leading-tight mb-1">Inventory</p>
          <div className="flex items-center gap-1.5">
            <span className="text-[17px] font-bold text-gray-900 leading-none">25</span>
            <IoWarningSharp className="text-[#EF4444] text-[14px]" />
          </div>
        </div>
      </div>
    </div>
  );
}
