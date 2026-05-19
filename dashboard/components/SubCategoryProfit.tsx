"use client"

import { subCategoryData } from "@/lib/data"
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
  ReferenceLine
} from "recharts"

export default function SubCategoryProfit() {
  const formatCurrency = (val: number) => `$${(val / 1000).toFixed(0)}k`

  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart
        data={subCategoryData}
        layout="vertical"
        margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
      >
        <CartesianGrid strokeDasharray="3 3" stroke="#334155" horizontal={false} />
        <XAxis type="number" stroke="#94a3b8" tickFormatter={formatCurrency} tickLine={false} axisLine={false} />
        <YAxis dataKey="name" type="category" stroke="#94a3b8" tickLine={false} axisLine={false} width={80} />
        <Tooltip
          cursor={{ fill: '#334155', opacity: 0.4 }}
          contentStyle={{ backgroundColor: "#1e293b", borderColor: "#334155", color: "#f8fafc" }}
          formatter={(value: number, name: string) => {
            if (name === "profit") return [new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(value), "Profit"]
            if (name === "margin") return [`${value}%`, "Margin"]
            return [value, name]
          }}
        />
        <ReferenceLine x={0} stroke="#94a3b8" />
        <Bar dataKey="profit" radius={[0, 4, 4, 0]} barSize={16}>
          {subCategoryData.map((entry, index) => (
            <Cell 
              key={`cell-${index}`} 
              fill={entry.profit > 0 ? '#10b981' : '#ef4444'} 
            />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  )
}
