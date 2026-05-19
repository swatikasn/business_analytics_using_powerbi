"use client"

import { topProducts } from "@/lib/data"
import { useState } from "react"

export default function TopProductsTable() {
  const [sortField, setSortField] = useState<keyof typeof topProducts[0]>("sales")
  const [sortAsc, setSortAsc] = useState(false)

  const handleSort = (field: keyof typeof topProducts[0]) => {
    if (sortField === field) {
      setSortAsc(!sortAsc)
    } else {
      setSortField(field)
      setSortAsc(false)
    }
  }

  const sortedData = [...topProducts].sort((a, b) => {
    if (a[sortField] < b[sortField]) return sortAsc ? -1 : 1
    if (a[sortField] > b[sortField]) return sortAsc ? 1 : -1
    return 0
  })

  const formatCurrency = (val: number) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(val)

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm text-left text-slate-300">
        <thead className="text-xs text-slate-400 uppercase bg-slate-800 border-b border-slate-700">
          <tr>
            <th scope="col" className="px-6 py-3 font-medium">Rank</th>
            <th scope="col" className="px-6 py-3 font-medium">Product Name</th>
            <th scope="col" className="px-6 py-3 font-medium cursor-pointer hover:text-white" onClick={() => handleSort('category')}>
              <div className="flex items-center gap-1">Category <span>↕️</span></div>
            </th>
            <th scope="col" className="px-6 py-3 font-medium text-right cursor-pointer hover:text-white" onClick={() => handleSort('sales')}>
              <div className="flex items-center justify-end gap-1">Revenue <span>↕️</span></div>
            </th>
            <th scope="col" className="px-6 py-3 font-medium text-right cursor-pointer hover:text-white" onClick={() => handleSort('profit')}>
              <div className="flex items-center justify-end gap-1">Profit <span>↕️</span></div>
            </th>
            <th scope="col" className="px-6 py-3 font-medium text-right cursor-pointer hover:text-white" onClick={() => handleSort('margin')}>
              <div className="flex items-center justify-end gap-1">Margin % <span>↕️</span></div>
            </th>
          </tr>
        </thead>
        <tbody>
          {sortedData.map((product, idx) => (
            <tr key={idx} className="bg-slate-800 border-b border-slate-700 hover:bg-slate-700/50 transition-colors">
              <td className="px-6 py-4">{idx + 1}</td>
              <td className="px-6 py-4 font-medium text-white truncate max-w-[300px]" title={product.name}>
                {product.name}
              </td>
              <td className="px-6 py-4">
                <span className={`px-2 py-1 text-xs rounded-full ${
                  product.category === 'Technology' ? 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/30' :
                  product.category === 'Furniture' ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30' :
                  'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                }`}>
                  {product.category}
                </span>
              </td>
              <td className="px-6 py-4 text-right">{formatCurrency(product.sales)}</td>
              <td className="px-6 py-4 text-right">{formatCurrency(product.profit)}</td>
              <td className={`px-6 py-4 text-right font-medium ${product.margin >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                {product.margin > 0 ? '+' : ''}{product.margin}%
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
