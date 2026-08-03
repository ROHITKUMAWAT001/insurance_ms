"use client";

import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, PieChart, Pie, Cell, Legend } from "recharts";
import { Card } from "@/components/ui/Card";

const COLORS = ["#F2673C", "#D9A566", "#16213A", "#2F9E63", "#3A6EA5"];

export function AdminCharts({
  policyTypeData,
  monthlyData,
}: {
  policyTypeData: { name: string; value: number }[];
  monthlyData: { month: string; amount: number }[];
}) {
  return (
    <div className="grid lg:grid-cols-2 gap-6">
      <Card className="p-6">
        <h2 className="font-display text-lg font-semibold text-ink mb-6">Monthly premium collection</h2>
        <ResponsiveContainer width="100%" height={280}>
          <BarChart data={monthlyData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#E3D5B8" vertical={false} />
            <XAxis dataKey="month" tick={{ fontSize: 12, fill: "#8B8474" }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 12, fill: "#8B8474" }} axisLine={false} tickLine={false} />
            <Tooltip
              contentStyle={{ borderRadius: 12, border: "1px solid #E3D5B8", fontSize: 13 }}
              formatter={(value) => [`₹${Number(value).toLocaleString("en-IN")}`, "Collected"]}
            />
            <Bar dataKey="amount" fill="#F2673C" radius={[8, 8, 0, 0]} maxBarSize={48} />
          </BarChart>
        </ResponsiveContainer>
      </Card>

      <Card className="p-6">
        <h2 className="font-display text-lg font-semibold text-ink mb-6">Policy distribution by type</h2>
        <ResponsiveContainer width="100%" height={280}>
          <PieChart>
            <Pie data={policyTypeData} dataKey="value" nameKey="name" innerRadius={60} outerRadius={95} paddingAngle={3}>
              {policyTypeData.map((_, i) => (
                <Cell key={i} fill={COLORS[i % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid #E3D5B8", fontSize: 13 }} />
            <Legend wrapperStyle={{ fontSize: 12 }} />
          </PieChart>
        </ResponsiveContainer>
      </Card>
    </div>
  );
}
