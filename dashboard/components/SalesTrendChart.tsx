"use client"

import { monthlyTrend } from "@/lib/data"
import {
  ComposedChart,
  Line,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  ReferenceLine
} from "recharts"

export default function SalesTrendChart() {
  const formatCurrency = (val: number) => `$${(val / 1000).toFixed(0)}k`

  return (
    <ResponsiveContainer width="100%" height="100%">
      <ComposedChart
        data={monthlyTrend}
        margin={{ top: 20, right: 20, bottom: 20, left: 20 }}
      >
        <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
        <XAxis 
          dataKey="month" 
          stroke="#94a3b8" 
          tickFormatter={(val) => val.includes("Jan") ? val.split(" ")[1] : ""}
          tickLine={false}
          axisLine={false}
        />
        <YAxis 
          yAxisId="left" 
          tickFormatter={formatCurrency} 
          stroke="#94a3b8" 
          axisLine={false}
          tickLine={false}
        />
        <YAxis 
          yAxisId="right" 
          orientation="right" 
          tickFormatter={formatCurrency} 
          stroke="#94a3b8" 
          axisLine={false}
          tickLine={false}
        />
        <Tooltip
          contentStyle={{ backgroundColor: "#1e293b", borderColor: "#334155", color: "#f8fafc" }}
          itemStyle={{ color: "#e2e8f0" }}
          formatter={(value: number, name: string) => [
            new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(value), 
            name.charAt(0).toUpperCase() + name.slice(1)
          ]}
        />
        <Legend />
        
        {/* Year Dividers */}
        <ReferenceLine x="Jan 2015" stroke="#475569" strokeDasharray="3 3" yAxisId="left" />
        <ReferenceLine x="Jan 2016" stroke="#475569" strokeDasharray="3 3" yAxisId="left" />
        <ReferenceLine x="Jan 2017" stroke="#475569" strokeDasharray="3 3" yAxisId="left" />

        <Bar yAxisId="left" dataKey="sales" name="Revenue" fill="#3b82f6" radius={[4, 4, 0, 0]} />
        <Line yAxisId="right" type="monotone" dataKey="profit" name="Profit" stroke="#10b981" strokeWidth={3} dot={{ r: 0 }} activeDot={{ r: 6 }} />
      </ComposedChart>
    </ResponsiveContainer>
  )
}
