import { FiSearch, FiMenu } from "react-icons/fi";
import { FaBell } from "react-icons/fa";
import { FaCalendar } from "react-icons/fa";
import { GiScooter } from "react-icons/gi";

export default function Header({ onMenuClick }) {
  return (
    <header className="sticky top-0 z-20 flex items-center gap-3 md:gap-4 px-4 md:px-6 py-3.5 bg-[#F8FAFC] shadow-sm">
      {/* Mobile Menu Toggle */}
      <button 
        onClick={onMenuClick}
        className="lg:hidden p-2 -ml-2 text-gray-600 hover:bg-gray-100 rounded-full"
      >
        <FiMenu size={20} />
      </button>

      {/* Action buttons - Hidden on small mobile, shown on md+ */}
      <div className="hidden sm:flex items-center gap-3 shrink-0">
        <button className="flex items-center gap-2 bg-white rounded-full pl-1.5 pr-4 py-1.5 text-[11px] font-bold text-gray-700 shadow-sm hover:shadow-md transition-all">
          <span className="w-7 h-7 bg-[#FFFBF4] rounded-full text-[#F59E0B] flex items-center justify-center text-base font-bold leading-none">+</span>
          <span className="hidden md:inline">Add Product</span>
        </button>
        <button className="flex items-center gap-2 bg-white rounded-full pl-1.5 pr-4 py-1.5 text-[11px] font-bold text-gray-700 shadow-sm hover:shadow-md transition-all">
          <span className="w-7 h-7 bg-[#FFFBF4] rounded-full text-[#F59E0B] flex items-center justify-center text-[14px]">
            <GiScooter />
          </span>
          <span className="hidden md:inline">Assign Delivery</span>
        </button>
      </div>

      {/* Spacer */}
      <div className="flex-1"></div>

      {/* Search - Responsive width */}
      <div className="flex-1 max-w-[380px] min-w-[150px]">
        <div className="relative flex items-center">
          <FiSearch className="absolute left-3 md:left-4 text-gray-400 text-sm md:text-base" />
          <input type="text" placeholder="Search"
            className="w-full bg-white rounded-full py-2 md:py-2.5 pl-9 md:pl-10 pr-4 text-[11px] md:text-[12px] font-semibold text-gray-700 focus:outline-none placeholder:text-gray-400 shadow-sm" />
        </div>
      </div>

      {/* Right Icons */}
      <div className="flex items-center gap-2 md:gap-4 shrink-0">
        <button className="hidden sm:flex w-[34px] md:w-[38px] h-[34px] md:h-[38px] bg-white text-gray-600 rounded-full items-center justify-center shadow-sm hover:shadow-md transition-all">
          <FaCalendar className="text-[14px] md:text-[16px]" />
        </button>
        <button className="w-[34px] md:w-[38px] h-[34px] md:h-[38px] bg-white text-gray-600 rounded-full flex items-center justify-center shadow-sm hover:shadow-md transition-all relative">
          <FaBell className="text-[16px] md:text-[18px]" />
        </button>
        <img src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=128&h=128&fit=crop&crop=face"
          alt="User" className="w-[34px] md:w-[40px] h-[34px] md:h-[40px] rounded-full shadow-sm object-cover border-2 border-white" />
      </div>
    </header>
  );
}
