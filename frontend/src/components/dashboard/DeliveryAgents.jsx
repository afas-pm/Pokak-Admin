import { agents } from "./mockData";

export default function DeliveryAgents() {
  return (
    <div className="bg-white rounded-[20px] p-5 shadow-sm flex flex-col h-[220px]">
      <div className="flex items-center justify-between mb-3">
        <p className="text-[14px] font-bold text-[black] uppercase tracking-[0.18em]">Delivery Agents</p>
        <button className="text-[10px] font-bold text-[#22C55E] hover:underline">View All</button>
      </div>
      <div className="flex flex-col gap-2.5">
        {agents.map((agent) => (
          <div key={agent.label} className={`${agent.cls} rounded-xl px-4 py-3 flex items-center justify-between`}>
            <span className="text-[11.5px] font-bold text-[#22C55E]">{agent.label}</span>
            <span className="text-[14px] font-bold text-gray-900">{agent.value}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
