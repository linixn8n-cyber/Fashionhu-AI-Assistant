import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from "recharts";

const COLORS = ["#7A1F4B", "#C9A15A", "#9C3868", "#E1C48C", "#5C4152", "#B23A48"];

export default function IntentBreakdownChart({ data }) {
  return (
    <ResponsiveContainer width="100%" height={260}>
      <PieChart>
        <Pie
          data={data}
          dataKey="value"
          nameKey="intent"
          innerRadius={62}
          outerRadius={92}
          paddingAngle={3}
        >
          {data.map((entry, index) => (
            <Cell key={entry.intent} fill={COLORS[index % COLORS.length]} stroke="none" />
          ))}
        </Pie>
        <Tooltip
  contentStyle={{
    background: "#2B0E22",
    border: "none",
    borderRadius: 12,
    padding: "10px 14px",
    boxShadow: "0 8px 24px rgba(43,14,34,0.35)",
  }}
  labelStyle={{ color: "#E1C48C", fontFamily: "Inter", fontSize: 12, fontWeight: 600, marginBottom: 2 }}
  itemStyle={{ color: "#FBF7F2", fontFamily: "Inter", fontSize: 13, padding: 0 }}
  formatter={(value, name) => [`${value} conversations`, name]}
/>
        <Legend
          verticalAlign="bottom"
          iconType="circle"
          iconSize={8}
          wrapperStyle={{ fontSize: 12, fontFamily: "Inter", color: "#5C4152" }}
        />
      </PieChart>
    </ResponsiveContainer>
  );
}
