import { MdClose } from "react-icons/md";
import { MdDashboardCustomize } from "react-icons/md";
import { BiPackage } from "react-icons/bi";
import { HiOutlineSpeakerphone } from "react-icons/hi";
import { PiShoppingCartSimpleLight } from "react-icons/pi";
import { HiOutlineMenuAlt2 } from "react-icons/hi";
import logo from "../../assets/Logo.png";

export default function Sidebar({ isOpen, onClose }) {
  return (
    <aside className={`
      fixed inset-y-0 left-0 z-50 w-[160px] bg-white transition-transform duration-300 ease-in-out border-r border-gray-100/40
      lg:translate-x-0 lg:static lg:block
      ${isOpen ? "translate-x-0" : "-translate-x-full"}
    `}>
      <div className="px-4 pt-5 flex flex-col h-full relative">
        {/* Mobile Close Button */}
        <button 
          onClick={onClose}
          className="lg:hidden absolute top-2 right-2 p-1 text-gray-500 hover:text-gray-700"
        >
          <MdClose size={20} />
        </button>

        <img src={logo} alt="Pokak" className="w-[95px] mb-8 ml-1" />
        <nav className="space-y-1 flex-1">
          <button className="w-full flex items-center gap-2.5 px-3 py-2 rounded-[10px] bg-[#E7F7ED] text-[#22C55E] text-[12px] font-bold">
            <MdDashboardCustomize className="text-[16px] shrink-0" />Dashboard
          </button>
          {[
            { icon: <BiPackage className="text-[16px]"/>,            label: "Products"  },
            { icon: <HiOutlineSpeakerphone className="text-[16px]"/>,label: "Promotion" },
            { icon: <PiShoppingCartSimpleLight className="text-[16px]"/>, label: "orders"    },
            { icon: <HiOutlineMenuAlt2 className="text-[16px]"/>,     label: "More"      },
          ].map(({ icon, label }) => (
            <button key={label} className="w-full flex items-center gap-2.5 px-3 py-2 rounded-[10px] text-gray-400 text-[12px] font-semibold hover:bg-gray-50 hover:text-gray-600 transition-colors">
              {icon}<span className="capitalize">{label}</span>
            </button>
          ))}
        </nav>
      </div>
    </aside>
  );
}
