import { keyInsights } from "@/lib/data"

export default function InsightsPanel() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {keyInsights.map((insight) => {
        
        let borderColor = "border-slate-600"
        let Icon = "ℹ️"
        let iconColor = "text-blue-400"
        let statColor = "text-blue-400"
        let bgColor = "bg-slate-800"

        if (insight.type === 'warning') {
          borderColor = "border-amber-500"
          Icon = "⚠️"
          iconColor = "text-amber-500"
          statColor = "text-amber-500"
          bgColor = "bg-amber-950/20"
        } else if (insight.type === 'success') {
          borderColor = "border-emerald-500"
          Icon = "✅"
          iconColor = "text-emerald-500"
          statColor = "text-emerald-500"
          bgColor = "bg-emerald-950/20"
        }

        return (
          <div key={insight.id} className={`rounded-xl p-6 border-l-4 border-y border-r border-slate-700 shadow-sm ${borderColor} ${bgColor}`}>
            <div className="flex items-start gap-4">
              <div className="mt-1 flex-shrink-0">
                <span className={`text-xl ${iconColor}`}>{Icon}</span>
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-bold text-white mb-2">{insight.title}</h3>
                
                <div className="flex items-baseline gap-2 mb-3">
                  <span className={`text-2xl font-black ${statColor}`}>{insight.stat}</span>
                  <span className="text-sm font-medium text-slate-400">{insight.statLabel}</span>
                </div>
                
                <p className="text-slate-300 text-sm mb-4 leading-relaxed">
                  {insight.description}
                </p>
                
                <div className="bg-slate-900/50 rounded-lg p-3 border border-slate-700">
                  <p className="text-sm text-slate-400 italic">
                    <span className="font-semibold text-slate-300 mr-1 not-italic">Recommendation:</span>
                    {insight.recommendation}
                  </p>
                </div>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
