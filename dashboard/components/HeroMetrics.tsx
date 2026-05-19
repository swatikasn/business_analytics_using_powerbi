import { kpiData } from "@/lib/data"

export default function HeroMetrics() {
  const formatCurrency = (val: number) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(val)
  
  const metrics = [
    {
      title: "Total Revenue",
      value: formatCurrency(kpiData.totalRevenue),
      icon: "💰",
      color: "border-blue-500",
      textClass: "text-blue-500"
    },
    {
      title: "Total Profit",
      value: formatCurrency(kpiData.totalProfit),
      icon: "📈",
      color: "border-green-500",
      textClass: "text-green-500"
    },
    {
      title: "Profit Margin",
      value: `${kpiData.profitMargin}%`,
      icon: "📊",
      color: "border-purple-500",
      textClass: "text-purple-500"
    },
    {
      title: "Total Orders",
      value: kpiData.totalOrders.toLocaleString(),
      icon: "🛒",
      color: "border-amber-500",
      textClass: "text-amber-500"
    },
    {
      title: "Avg Order Value",
      value: formatCurrency(kpiData.avgOrderValue),
      icon: "📦",
      color: "border-slate-400",
      textClass: "text-slate-400"
    }
  ]

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '12px' }}>
      {metrics.map((m, i) => (
        <div key={i} className={`bg-slate-800 rounded-xl p-5 border-l-4 ${m.color} border-y border-r border-slate-700 shadow-sm flex flex-col`}>
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-sm font-medium text-slate-400">{m.title}</h3>
            <span className={`text-xl opacity-70 ${m.textClass}`}>{m.icon}</span>
          </div>
          <p className="text-2xl font-bold text-white mt-1">{m.value}</p>
        </div>
      ))}
    </div>
  )
}
