import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from "recharts";

const STATUS_COLORS = {
  Delivered: "#3F7A5D",
  Shipped: "#7A1F4B",
  Processing: "#C97A2B",
  Pending: "#5C4152",
};

export default function OrderStatusChart({ data }) {
  return (
    <ResponsiveContainer width="100%" height={260}>
      <BarChart data={data} margin={{ top: 10, right: 12, left: -12, bottom: 0 }}>
        <CartesianGrid vertical={false} stroke="#F4E3E0" />
        <XAxis
          dataKey="status"
          tickLine={false}
          axisLine={false}
          tick={{ fill: "#5C4152", fontSize: 12, fontFamily: "Inter" }}
        />
        <YAxis tickLine={false} axisLine={false} tick={{ fill: "#5C4152", fontSize: 12, fontFamily: "Inter" }} />
        <Tooltip
  cursor={{ fill: "#F4E3E0" }}
  contentStyle={{
    background: "#2B0E22",
    border: "none",
    borderRadius: 12,
    padding: "10px 14px",
    boxShadow: "0 8px 24px rgba(43,14,34,0.35)",
  }}
  labelStyle={{ color: "#E1C48C", fontFamily: "Inter", fontSize: 12, fontWeight: 600, marginBottom: 2 }}
  itemStyle={{ color: "#FBF7F2", fontFamily: "Inter", fontSize: 13, padding: 0 }}
  formatter={(value) => [`${value} orders`, "Count"]}
/>
<Bar dataKey="value" name="Orders" radius={[8, 8, 0, 0]} maxBarSize={48}>
          {data.map((entry) => (
            <Cell key={entry.status} fill={STATUS_COLORS[entry.status] || "#7A1F4B"} />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}
