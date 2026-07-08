"use client";

import React from "react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from "recharts";

interface RevenueDataPoint {
  month: string;
  revenue: number;
}

export default function RevenueLineChart({ data }: { data: RevenueDataPoint[] }) {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <AreaChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
        <defs>
          <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#06B6D4" stopOpacity={0.35} />
            <stop offset="95%" stopColor="#06B6D4" stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke="rgba(10, 25, 41, 0.12)" vertical={false} />
        <XAxis
          dataKey="month"
          stroke="#64748b"
          fontSize={11}
          tickLine={false}
          axisLine={false}
          dy={10}
        />
        <YAxis
          stroke="#64748b"
          fontSize={11}
          tickLine={false}
          axisLine={false}
          dx={-5}
          tickFormatter={(val) => `$${val}`}
        />
        <Tooltip
          cursor={{ stroke: "rgba(10, 25, 41, 0.15)" }}
          contentStyle={{ backgroundColor: "#ffffff", borderColor: "rgba(10, 25, 41, 0.2)", borderRadius: 12 }}
          labelStyle={{ color: "#06B6D4", fontSize: 11, fontWeight: 500 }}
          itemStyle={{ color: "#0f172a", fontSize: 13, fontWeight: 600 }}
        />
        <Area
          type="monotone"
          dataKey="revenue"
          stroke="#06B6D4"
          strokeWidth={2.5}
          fillOpacity={1}
          fill="url(#colorRevenue)"
        />
      </AreaChart>
    </ResponsiveContainer>
  );
}
