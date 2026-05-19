"use client"

import { regionalData } from "@/lib/data"
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell
} from "recharts"

export default function RegionalHeatmap() {
  const formatCurrency = (val: number) => `$${(val / 1000).toFixed(0)}k`
  
  // Sort by sales descending
  const sortedData = [...regionalData].sort((a, b) => b.sales - a.sales)

  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart
        data={sortedData}
        layout="vertical"
        margin={{ top: 5, right: 30, left: 10, bottom: 5 }}
      >
        <CartesianGrid strokeDasharray="3 3" stroke="#334155" horizontal={false} />
        <XAxis type="number" stroke="#94a3b8" tickFormatter={formatCurrency} tickLine={false} axisLine={false} />
        <YAxis dataKey="region" type="category" stroke="#94a3b8" tickLine={false} axisLine={false} width={60} />
        <Tooltip
          cursor={{ fill: '#334155', opacity: 0.4 }}
          contentStyle={{ backgroundColor: "#1e293b", borderColor: "#334155", color: "#f8fafc" }}
          formatter={(value: number, name: string) => {
            if (name === "sales") return [new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(value), "Revenue"]
            if (name === "margin") return [`${value}%`, "Margin"]
            return [value, name]
          }}
        />
        <Bar dataKey="sales" radius={[0, 4, 4, 0]} barSize={24}>
          {sortedData.map((entry, index) => (
            <Cell 
              key={`cell-${index}`} 
              fill={entry.margin > 12 ? '#10b981' : entry.margin > 10 ? '#f59e0b' : '#ef4444'} 
            />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  )
}
