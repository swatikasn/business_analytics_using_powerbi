import { segmentData } from "@/lib/data"

export default function CustomerSegments() {
  const formatCurrency = (val: number) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(val)
  
  return (
    <div className="flex flex-col h-full justify-between gap-4">
      {segmentData.map((seg, i) => (
        <div key={i} className="bg-slate-700/50 rounded-lg p-4 border border-slate-600 flex-1 flex flex-col justify-center">
          <div className="flex items-center justify-between mb-2">
            <h3 className="font-semibold text-white flex items-center gap-2">
              <span className="text-indigo-400">👥</span>
              {seg.segment}
            </h3>
            <span className="text-xs font-medium px-2 py-1 bg-indigo-500/20 text-indigo-300 rounded-full">
              {seg.margin}% Margin
            </span>
          </div>
          <div className="grid grid-cols-2 gap-2 mt-2">
            <div>
              <p className="text-xs text-slate-400">Revenue</p>
              <p className="text-sm font-bold text-slate-200">{formatCurrency(seg.sales)}</p>
            </div>
            <div>
              <p className="text-xs text-slate-400">Avg Order</p>
              <p className="text-sm font-bold text-slate-200">{formatCurrency(seg.avgOrderValue)}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
