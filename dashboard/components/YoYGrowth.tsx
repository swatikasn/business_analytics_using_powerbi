"use client"

import { yoyData } from "@/lib/data"
import {
  ComposedChart,
  Line,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from "recharts"

export default function YoYGrowth() {
  const formatCurrency = (val: number) => `$${(val / 1000).toFixed(0)}k`

  return (
    <ResponsiveContainer width="100%" height="100%">
      <ComposedChart
        data={yoyData}
        margin={{ top: 20, right: 20, bottom: 0, left: 0 }}
      >
        <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
        <XAxis dataKey="year" stroke="#94a3b8" tickLine={false} axisLine={false} />
        <YAxis 
          yAxisId="left" 
          tickFormatter={formatCurrency} 
          stroke="#94a3b8" 
          axisLine={false}
          tickLine={false}
          width={60}
        />
        <YAxis 
          yAxisId="right" 
          orientation="right" 
          stroke="#94a3b8" 
          axisLine={false}
          tickLine={false}
          tickFormatter={(val) => `${val}%`}
          width={40}
        />
        <Tooltip
          contentStyle={{ backgroundColor: "#1e293b", borderColor: "#334155", color: "#f8fafc" }}
          formatter={(value: number, name: string) => {
            if (name === "growth") return [`${value}%`, "Growth YoY"]
            return [new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(value), "Revenue"]
          }}
        />
        <Legend />
        <Bar yAxisId="left" dataKey="sales" name="Revenue" fill="#3b82f6" radius={[4, 4, 0, 0]} barSize={30} />
        <Line yAxisId="right" type="monotone" dataKey="growth" name="Growth %" stroke="#f59e0b" strokeWidth={3} dot={{ r: 4 }} />
      </ComposedChart>
    </ResponsiveContainer>
  )
}
