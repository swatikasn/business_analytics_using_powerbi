"use client"

import { categoryData } from "@/lib/data"
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  LabelList
} from "recharts"

export default function CategoryBreakdown() {
  const formatCurrency = (val: number) => `$${(val / 1000).toFixed(0)}k`

  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart
        data={categoryData}
        margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
      >
        <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
        <XAxis dataKey="category" stroke="#94a3b8" tickLine={false} axisLine={false} />
        <YAxis stroke="#94a3b8" tickFormatter={formatCurrency} tickLine={false} axisLine={false} />
        <Tooltip
          cursor={{ fill: '#334155', opacity: 0.4 }}
          contentStyle={{ backgroundColor: "#1e293b", borderColor: "#334155", color: "#f8fafc" }}
          formatter={(value: number, name: string) => [
            new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(value), 
            name.charAt(0).toUpperCase() + name.slice(1)
          ]}
        />
        <Legend />
        <Bar dataKey="sales" name="Revenue" fill="#6366f1" radius={[4, 4, 0, 0]} barSize={40} />
        <Bar dataKey="profit" name="Profit" fill="#10b981" radius={[4, 4, 0, 0]} barSize={40}>
          <LabelList 
            dataKey="margin" 
            position="top" 
            fill="#94a3b8" 
            formatter={(val: number) => `${val}%`}
            fontSize={12}
          />
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  )
}
