import { useState } from "react";
import Sidebar from "./dashboard/Sidebar";
import Header from "./dashboard/Header";
import SalesOverviewCard from "./dashboard/SalesOverviewCard";
import SalesChart from "./dashboard/SalesChart";
import GenerateReports from "./dashboard/GenerateReports";
import OrderStatus from "./dashboard/OrderStatus";
import DeliveryAgents from "./dashboard/DeliveryAgents";
import SupportTickets from "./dashboard/SupportTickets";
import InventoryLevels from "./dashboard/InventoryLevels";
import RecentOrders from "./dashboard/RecentOrders";

const Admin = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

  return (
    <div className="flex bg-[#F4F6F9] h-screen font-sans text-gray-900 overflow-hidden relative">
      {isSidebarOpen && (
        <div className="fixed inset-0 bg-black/50 z-40 lg:hidden" onClick={toggleSidebar} />
      )}

      <Sidebar isOpen={isSidebarOpen} onClose={toggleSidebar} />

      <main className="flex-1 flex flex-col min-w-0 h-screen overflow-y-auto overflow-x-hidden">
        <Header onMenuClick={toggleSidebar} />

        <div className="px-4 md:px-5 py-4 flex-1">
          {/* Top Towers: 3 columns */}
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_1fr_0.9fr] gap-4 items-start mb-4">
            {/* Col 1 */}
            <div className="flex flex-col gap-4">
              <SalesOverviewCard />
              <OrderStatus />
            </div>

            {/* Col 2 */}
            <div className="flex flex-col gap-4">
              <SalesChart />
              <DeliveryAgents />
            </div>

            {/* Col 3 */}
            <div className="flex flex-col gap-4">
              <GenerateReports />
              <SupportTickets />
            </div>
          </div>

          {/* Bottom section: Wide items */}
          <div className="grid grid-cols-1 lg:grid-cols-[600px_1fr] gap-4 items-start">
            <InventoryLevels />
            <RecentOrders />
          </div>
        </div>
      </main>
    </div>
  );
};

export default Admin;