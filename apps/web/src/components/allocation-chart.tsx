"use client";

import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Legend,
  Tooltip,
} from "recharts";

const COLORS = ["#1e3a5f", "#3b82f6", "#94a3b8"];

interface AllocationChartProps {
  stocksPercent: string;
  cryptoPercent: string;
  cashPercent: string;
}

export function AllocationChart({
  stocksPercent,
  cryptoPercent,
  cashPercent,
}: AllocationChartProps) {
  const data = [
    { name: "Stocks", value: parseFloat(stocksPercent) },
    { name: "Crypto", value: parseFloat(cryptoPercent) },
    { name: "Cash", value: parseFloat(cashPercent) },
  ].filter((d) => d.value > 0);

  return (
    <ResponsiveContainer width="100%" height={280}>
      <PieChart>
        <Pie
          data={data}
          dataKey="value"
          nameKey="name"
          cx="50%"
          cy="50%"
          outerRadius={90}
          label={({ name, value }) => `${name} ${value.toFixed(1)}%`}
        >
          {data.map((_, i) => (
            <Cell key={i} fill={COLORS[i % COLORS.length]} />
          ))}
        </Pie>
        <Tooltip formatter={(v: number) => `${v.toFixed(1)}%`} />
        <Legend />
      </PieChart>
    </ResponsiveContainer>
  );
}
