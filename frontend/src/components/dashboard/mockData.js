/* ══════════════════ DATA ══════════════════ */
export const salesData = [
  { month: "Jan", Electronics: 20000, Grocery: 30000, Decors: 15000 },
  { month: "Feb", Electronics: 26000, Grocery: 20000, Decors: 16500 },
  { month: "Mar", Electronics: 23000, Grocery: 15000, Decors: 23000 },
  { month: "Apr", Electronics: 35000, Grocery: 16000, Decors: 19000 },
  { month: "May", Electronics: 36000, Grocery: 19000, Decors: 13000 },
];

export const orderStatusData = [
  { name: "Pending",          value: 15, color: "#FBDD61" },
  { name: "Out For Delivery", value: 25, color: "#7367F0" },
  { name: "Delivered",        value: 35, color: "#39DA8A" },
  { name: "Processing",       value: 15, color: "#FFB85C" },
  { name: "Cancelled",        value: 10, color: "#FF5B5C" },
];

export const inventoryData = [
  { name: "Personal care & Hygiene",   inStock: 400, lowStock: 50,  outOfStock: 20, total: 470 },
  { name: "Grocery & Kitchen",         inStock: 800, lowStock: 80,  outOfStock: 30, total: 910 },
  { name: "Baby & Kids",               inStock: 300, lowStock: 40,  outOfStock: 10, total: 350 },
  { name: "Household Essentials",      inStock: 500, lowStock: 50,  outOfStock: 30, total: 580 },
  { name: "Health & Wellness",         inStock: 200, lowStock: 20,  outOfStock: 5,  total: 225 },
  { name: "Home & Living",             inStock: 250, lowStock: 30,  outOfStock: 10, total: 290 },
  { name: "Electronics & Accessories", inStock: 350, lowStock: 40,  outOfStock: 20, total: 410 },
  { name: "Office & School",           inStock: 150, lowStock: 10,  outOfStock: 5,  total: 165 },
  { name: "Seasonal & Holiday",        inStock: 100, lowStock: 5,   outOfStock: 5,  total: 110 },
  { name: "Pet Care",                  inStock: 200, lowStock: 20,  outOfStock: 10, total: 230 },
];

export const recentOrders = [
  { id: "#123655", name: "John Doe", amount: "₹2500",   status: "delivered" },
  { id: "#123655", name: "John Doe", amount: "₹3000",   status: "warning"   },
  { id: "#123655", name: "John Doe", amount: "₹250",    status: "delivery"  },
  { id: "#123655", name: "John Doe", amount: "₹500",    status: "cancelled" },
  { id: "#123655", name: "John Doe", amount: "₹10,000", status: "delivered" },
];

export const reportTypes = [
  "Payment Reports",
  "Order Reports",
  "Inventory Reports",
  "Customer Reports",
  "Delivery Reports",
  "Promotion Reports",
];

export const calendarDays = [
  { day: "sun",  date: "02" },
  { day: "Mon",  date: "03", active: true },
  { day: "Tue",  date: "04" },
  { day: "Wed",  date: "05" },
  { day: "Thur", date: "06" },
  { day: "Fri",  date: "07" },
  { day: "Sat",  date: "08" },
];

export const tickets = [
  { id: 101, user: "John Doe",  type: "Order",   date: "2023-10-01" },
  { id: 111, user: "Alan John", type: "Payment", date: "2023-10-01" },
];

export const agents = [
  { label: "Total Agents",     value: "30",  cls: "bg-[#F1FAF5]" },
  { label: "Active Agents",    value: "20",  cls: "bg-[#F1FAF5]" },
  { label: "On-Time Delivery", value: "95%", cls: "bg-[#F1FAF5]" },
];
