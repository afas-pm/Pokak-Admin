import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, LabelList, CartesianGrid } from "recharts";
import { inventoryData } from "./mockData";

export default function InventoryLevels() {
  return (
    <div className="bg-white rounded-[20px] p-5 shadow-sm flex flex-col gap-3 w-full">
      <p className="text-[14px] font-bold text-black uppercase tracking-[0.18em]">Inventory Levels</p>

      <div className="flex justify-center gap-6">
        {[{ c: "#10B981", l: "In Stock" }, { c: "#F59E0B", l: "Low Stock" }, { c: "#EF4444", l: "Out of Stock" }].map(({ c, l }) => (
          <div key={l} className="flex items-center gap-1.5">
            <span className="w-4 h-3 rounded-[2px]" style={{ backgroundColor: c }} />
            <span className="text-[10px] font-medium text-gray-500">{l}</span>
          </div>
        ))}
      </div>

      <div className="h-[320px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={inventoryData} layout="vertical" margin={{ top: 0, right: 20, left: 0, bottom: 0 }} barGap={0} barCategoryGap="20%">
            <CartesianGrid strokeDasharray="0" horizontal={false} vertical={true} stroke="#E5E7EB" />
            <XAxis type="number" domain={[0, 1000]} ticks={[0, 200, 400, 600, 800, 1000]}
              axisLine={false} tickLine={false} tick={{ fill: "#6B7280", fontSize: 9, fontWeight: 500 }} />
            <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} width={120}
              tick={{ fill: "#374151", fontSize: 9, fontWeight: 500, textAnchor: "end" }} interval={0} />
            <Tooltip cursor={{ fill: "rgba(0,0,0,0.03)" }}
              contentStyle={{ borderRadius: "8px", border: "none", boxShadow: "0 4px 15px rgba(0,0,0,0.08)", padding: "6px 10px", fontSize: "10px", fontWeight: 700 }} />
            <Bar dataKey="inStock"    stackId="a" fill="#10B981" barSize={16}>
              <LabelList dataKey="inStock" position="insideRight" fill="#fff" fontSize={9} fontWeight={700} />
            </Bar>
            <Bar dataKey="lowStock"   stackId="a" fill="#F59E0B" barSize={16} />
            <Bar dataKey="outOfStock" stackId="a" fill="#EF4444" barSize={16} radius={[0, 3, 3, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}