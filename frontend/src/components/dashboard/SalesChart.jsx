import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";
import { salesData } from "./mockData";

const legend = [
  { c: "#312E81", l: "Electronics" },
  { c: "#0D9488", l: "Grocery" },
  { c: "#D97706", l: "Decors" },
];

export default function SalesChart() {
  return (
    <div className="bg-white rounded-[20px] p-5 shadow-sm flex flex-col gap-3">

      <p className="text-[14px] font-bold text-[black] uppercase tracking-[0.18em]">Sales Over Time</p>

      <div className="w-full h-[134px]">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={salesData} margin={{ top: 5, right: 10, left: 0, bottom: 5 }}>
            <CartesianGrid vertical={false} stroke="#E5E7EB" strokeDasharray="0" />
            <XAxis dataKey="month" axisLine={{ stroke: "#E5E7EB" }} tickLine={false}
              tick={{ fill: "#6B7280", fontSize: 12, fontWeight: 500 }} dy={8} padding={{ left: 15, right: 15 }} />
            <YAxis axisLine={false} tickLine={false}
              tick={{ fill: "#6B7280", fontSize: 12, fontWeight: 500 }}
              ticks={[0, 10000, 20000, 30000, 40000]} width={48} />
            <Tooltip contentStyle={{ borderRadius: "8px", border: "none", boxShadow: "0 4px 15px rgba(0,0,0,0.08)", padding: "8px 12px", fontSize: "11px", fontWeight: 700 }}
              cursor={{ stroke: "#E2E8F0", strokeWidth: 1 }} />
            <Line type="monotone" dataKey="Electronics" stroke="#312E81" strokeWidth={2.5} dot={{ r: 4, fill: "#312E81", strokeWidth: 0 }} activeDot={{ r: 6 }} />
            <Line type="monotone" dataKey="Grocery" stroke="#0D9488" strokeWidth={2.5} dot={{ r: 4, fill: "#0D9488", strokeWidth: 0 }} activeDot={{ r: 6 }} />
            <Line type="monotone" dataKey="Decors" stroke="#D97706" strokeWidth={2.5} dot={{ r: 4, fill: "#D97706", strokeWidth: 0 }} activeDot={{ r: 6 }} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="flex items-center gap-6">
        {legend.map(({ c, l }) => (
          <div key={l} className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-sm" style={{ backgroundColor: c }} />
            <span className="text-[11px] font-bold" style={{ color: c }}>{l}</span>
          </div>
        ))}
      </div>

    </div>
  );
}