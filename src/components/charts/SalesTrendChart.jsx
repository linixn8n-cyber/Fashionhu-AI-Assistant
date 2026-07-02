import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

export default function SalesTrendChart({ data }) {
  return (
    <ResponsiveContainer width="100%" height={260}>
      <AreaChart data={data} margin={{ top: 10, right: 12, left: -12, bottom: 0 }}>
        <defs>
          <linearGradient id="revenueFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#7A1F4B" stopOpacity={0.35} />
            <stop offset="100%" stopColor="#7A1F4B" stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid vertical={false} stroke="#F4E3E0" />
        <XAxis
          dataKey="day"
          tickLine={false}
          axisLine={false}
          tick={{ fill: "#5C4152", fontSize: 12, fontFamily: "Inter" }}
        />
        <YAxis
          tickLine={false}
          axisLine={false}
          tick={{ fill: "#5C4152", fontSize: 12, fontFamily: "Inter" }}
          tickFormatter={(v) => `${v / 1000}k`}
        />
        <Tooltip
  cursor={{ stroke: "#C9A15A", strokeWidth: 1, strokeDasharray: "4 4" }}
  contentStyle={{
    background: "#2B0E22",
    border: "none",
    borderRadius: 12,
    padding: "10px 14px",
    boxShadow: "0 8px 24px rgba(43,14,34,0.35)",
  }}
  labelStyle={{ color: "#E1C48C", fontFamily: "Inter", fontSize: 12, fontWeight: 600, marginBottom: 4 }}
  itemStyle={{ color: "#FBF7F2", fontFamily: "Inter", fontSize: 13, padding: 0 }}
  formatter={(value, name) => [
    name === "revenue" ? `Rs ${value.toLocaleString()}` : value,
    name === "revenue" ? "Revenue" : "Orders",
  ]}
/>
        <Area
          type="monotone"
          dataKey="revenue"
          stroke="#7A1F4B"
          strokeWidth={2.5}
          fill="url(#revenueFill)"
        />
      </AreaChart>
    </ResponsiveContainer>
  );
}
