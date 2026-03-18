import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";
import { orderStatusData } from "./mockData";

const legendOrder = ["Pending", "Processing", "Out For Delivery", "Delivered", "Cancelled"];
const RADIAN = Math.PI / 180;

const renderCustomizedLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, percent, index }) => {
  if (orderStatusData[index].name !== "Out For Delivery") return null;

  // Text: center of slice
  const rText = innerRadius + (outerRadius - innerRadius) * 0.5;
  const tx = cx + rText * Math.cos(-midAngle * RADIAN);
  const ty = cy + rText * Math.sin(-midAngle * RADIAN);

  // Connector: Right-angled stepped line
  const xStart = cx + outerRadius * Math.cos(-midAngle * RADIAN);
  const yStart = cy + outerRadius * Math.sin(-midAngle * RADIAN);

  const xPivot = cx + outerRadius + 18; 
  const yTarget = cy + 4; // Align with the legend bubble
  const xEnd = xPivot + 10;

  return (
    <g>
      <text x={tx} y={ty} fill="white" textAnchor="middle" dominantBaseline="central"
        fontSize="14" fontWeight="800">
        {`${(percent * 100).toFixed(0)}%`}
      </text>
      <polyline
        points={`${xStart},${yStart} ${xPivot},${yStart} ${xPivot},${yTarget} ${xEnd},${yTarget}`}
        fill="none" stroke="#7367F0" strokeWidth="1.5"
      />
    </g>
  );
};

export default function OrderStatus() {
  const legendItems = legendOrder.map(name => orderStatusData.find(d => d.name === name));

  return (
    <div className="bg-white rounded-[20px] p-3 shadow-sm flex flex-col gap-0">
      <p className="text-[14px] font-bold text-[#2D2D2D] uppercase tracking-wider">ORDER STATUS</p>

      <div className="flex items-center justify-between flex-grow mt-2">
        <div className="w-[180px] h-[170px] shrink-0">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart margin={{ top: 0, right: 35, bottom: 0, left: 0 }}>
              <Pie
                data={orderStatusData}
                cx="55%" cy="50%"
                innerRadius={35} outerRadius={75}
                paddingAngle={0} dataKey="value" stroke="none"
                startAngle={117} endAngle={-243}
                labelLine={false} label={renderCustomizedLabel}
              >
                {orderStatusData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="flex flex-col gap-2 flex-1 pr-1">
          {legendItems.map((status) => (
            <div key={status.name} className="flex items-center gap-3">
              <span className="w-3.5 h-3.5 rounded-full shrink-0" style={{ backgroundColor: status.color }} />
              <span className={`text-[13px] leading-tight ${status.name === "Out For Delivery" ? "font-bold text-[#333]" : "font-medium text-[#9E9E9E]"}`}>
                {status.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}