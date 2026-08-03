"use client";

import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";

export function PremiumChart({ data }: { data: { month: string; amount: number }[] }) {
  return (
    <ResponsiveContainer width="100%" height={260}>
      <AreaChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
        <defs>
          <linearGradient id="premiumGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#F2673C" stopOpacity={0.35} />
            <stop offset="100%" stopColor="#F2673C" stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke="#E3D5B8" vertical={false} />
        <XAxis dataKey="month" tick={{ fontSize: 12, fill: "#8B8474" }} axisLine={false} tickLine={false} />
        <YAxis tick={{ fontSize: 12, fill: "#8B8474" }} axisLine={false} tickLine={false} />
        <Tooltip
          contentStyle={{ borderRadius: 12, border: "1px solid #E3D5B8", fontSize: 13 }}
          formatter={(value) => [`₹${Number(value).toLocaleString("en-IN")}`, "Amount"]}
        />
        <Area type="monotone" dataKey="amount" stroke="#F2673C" strokeWidth={2.5} fill="url(#premiumGradient)" />
      </AreaChart>
    </ResponsiveContainer>
  );
}
