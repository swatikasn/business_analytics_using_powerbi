import { projectMeta } from "@/lib/data"
import HeroMetrics from "@/components/HeroMetrics"
import SalesTrendChart from "@/components/SalesTrendChart"
import CategoryBreakdown from "@/components/CategoryBreakdown"
import RegionalHeatmap from "@/components/RegionalHeatmap"
import SubCategoryProfit from "@/components/SubCategoryProfit"
import CustomerSegments from "@/components/CustomerSegments"
import ShippingAnalysis from "@/components/ShippingAnalysis"
import YoYGrowth from "@/components/YoYGrowth"
import TopProductsTable from "@/components/TopProductsTable"
import InsightsPanel from "@/components/InsightsPanel"

export default function Dashboard() {
  return (
    <div className="min-h-screen pb-10">
      {/* 1. Top Navigation Bar */}
      <header className="bg-slate-900 border-b border-slate-800 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold text-white tracking-tight">{projectMeta.title}</h1>
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                  {projectMeta.tools.map((tool) => (
                    <span key={tool} className="px-2 py-0.5 bg-slate-800 rounded-full text-xs font-medium border border-slate-700">
                      {tool}
                    </span>
                  ))}
                </div>
            </div>
            <div className="flex items-center gap-3">
              <a 
                href={projectMeta.githubUrl} 
                target="_blank" 
                rel="noreferrer"
                className="inline-flex items-center justify-center px-4 py-2 text-sm font-medium text-white bg-indigo-600 rounded-md hover:bg-indigo-700 transition-colors"
              >
                View on GitHub
              </a>
              <span className="inline-flex items-center justify-center px-3 py-2 text-sm font-medium text-slate-300 bg-slate-800 rounded-md border border-slate-700">
                Power BI Guide
              </span>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* 2. KPI Cards Row */}
        <HeroMetrics />

        {/* 3. Monthly Revenue & Profit Trend */}
        <section className="bg-slate-800 rounded-xl p-6 border border-slate-700 shadow-sm">
          <div className="mb-6">
            <h2 className="text-lg font-semibold text-white">Monthly Revenue & Profit Trend (2014–2017)</h2>
            <p className="text-sm text-slate-400">Consistent Q4 peaks drive the majority of annual profitability.</p>
          </div>
          <div className="h-[320px] w-full">
            <SalesTrendChart />
          </div>
        </section>

        {/* 4. Category & Regional Analysis */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
          <section className="lg:col-span-3 bg-slate-800 rounded-xl p-6 border border-slate-700 shadow-sm">
            <div className="mb-6">
              <h2 className="text-lg font-semibold text-white">Revenue by Category</h2>
              <p className="text-sm text-slate-400">Technology leads in both volume and profit margin.</p>
            </div>
            <div className="h-[300px] w-full">
              <CategoryBreakdown />
            </div>
          </section>
          
          <section className="lg:col-span-2 bg-slate-800 rounded-xl p-6 border border-slate-700 shadow-sm">
            <div className="mb-6">
              <h2 className="text-lg font-semibold text-white">Regional Performance</h2>
              <p className="text-sm text-slate-400">West region dominates sales, Central struggles with margin.</p>
            </div>
            <div className="h-[300px] w-full">
              <RegionalHeatmap />
            </div>
          </section>
        </div>

        {/* 5. Sub-Category Profit Chart */}
        <section className="bg-slate-800 rounded-xl p-6 border border-slate-700 shadow-sm">
          <div className="mb-6">
            <h2 className="text-lg font-semibold text-white">Profit by Sub-Category — Loss-Making Highlighted in Red</h2>
            <p className="text-sm text-slate-400">Tables and Bookcases are heavily discounting the overall Furniture category margin.</p>
          </div>
          <div className="h-[500px] w-full">
            <SubCategoryProfit />
          </div>
        </section>

        {/* 6. Three-column section: Segments + Shipping + YoY */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <section className="bg-slate-800 rounded-xl p-6 border border-slate-700 shadow-sm flex flex-col">
            <div className="mb-6">
              <h2 className="text-lg font-semibold text-white">Customer Segments</h2>
              <p className="text-sm text-slate-400">Corporate shows best efficiency.</p>
            </div>
            <div className="flex-1">
              <CustomerSegments />
            </div>
          </section>

          <section className="bg-slate-800 rounded-xl p-6 border border-slate-700 shadow-sm flex flex-col">
            <div className="mb-6">
              <h2 className="text-lg font-semibold text-white">Order Distribution by Shipping</h2>
              <p className="text-sm text-slate-400">Standard class averages 5 days to ship.</p>
            </div>
            <div className="flex-1 h-[250px]">
              <ShippingAnalysis />
            </div>
          </section>

          <section className="bg-slate-800 rounded-xl p-6 border border-slate-700 shadow-sm flex flex-col">
            <div className="mb-6">
              <h2 className="text-lg font-semibold text-white">YoY Revenue Growth</h2>
              <p className="text-sm text-slate-400">Strongest growth seen in 2016.</p>
            </div>
            <div className="flex-1 h-[250px]">
              <YoYGrowth />
            </div>
          </section>
        </div>

        {/* 7. Top Products Table */}
        <section className="bg-slate-800 rounded-xl border border-slate-700 shadow-sm overflow-hidden">
          <div className="p-6 border-b border-slate-700">
            <h2 className="text-lg font-semibold text-white">Top 10 Products by Revenue</h2>
            <p className="text-sm text-slate-400">High-ticket technology items dominate the top revenue spots.</p>
          </div>
          <TopProductsTable />
        </section>

        {/* 8. Insights Panel */}
        <section className="mt-8">
          <h2 className="text-2xl font-bold text-white mb-6">Key Business Findings</h2>
          <InsightsPanel />
        </section>
      </main>

      {/* 9. Footer */}
      <footer className="mt-12 py-8 border-t border-slate-800 text-center text-sm text-slate-500">
        <p>MBA (Analytics), IIM Kashipur · E-Commerce Sales Analytics Dashboard</p>
        <div className="mt-2 flex justify-center gap-4">
          <a href={projectMeta.githubUrl} className="hover:text-white transition-colors">View on GitHub</a>
        </div>
      </footer>
    </div>
  )
}
