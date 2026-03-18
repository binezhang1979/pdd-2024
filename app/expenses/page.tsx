'use client'

import { Fragment } from 'react'
import dynamic from 'next/dynamic'
import { PieChart } from 'lucide-react'
import { expenseAnalysis } from '@/data/pdd2024'

const ExpenseStructureChart = dynamic(() => import('@/components/charts/ExpenseStructureChart'), { ssr: false })

const toYi = (v: number) => (v / 100_000).toFixed(1)

const rows = expenseAnalysis.map((d) => ({
  year: d.year,
  cost: { value: toYi(d.costOfRevenue), pct: d.costPct },
  sales: { value: toYi(d.salesMarketing), pct: d.salesPct },
  admin: { value: toYi(d.generalAdmin), pct: d.adminPct },
  rd: { value: toYi(d.researchDev), pct: d.rdPct },
  total: {
    value: toYi(d.costOfRevenue + d.salesMarketing + d.generalAdmin + d.researchDev),
    pct: +(d.costPct + d.salesPct + d.adminPct + d.rdPct).toFixed(1),
  },
  op: { value: toYi(d.operatingProfit), pct: d.opPct },
}))

const items = [
  { label: '营业成本', key: 'cost' as const },
  { label: '销售费用', key: 'sales' as const },
  { label: '管理费用', key: 'admin' as const },
  { label: '研发费用', key: 'rd' as const },
  { label: '合计费用', key: 'total' as const },
  { label: '营业利润', key: 'op' as const },
]

const trends = [
  { text: '成本率从24.1%升至39.1%——主要受履约费用（fulfillment fees）和支付处理费用增长驱动。2022→2023年还叠加了维护成本和客服中心费用的增加。', page: 'pp.96, 99' },
  { text: '销售费用率从41.6%降至28.3%——销售费用绝对额从¥543亿增至¥1,113亿，增长主要来自广告费用及促销优惠券费用的增加，用于品牌推广和用户增长与活跃度提升。但费用增速低于收入增速，占比持续下降。', page: 'pp.96, 99' },
  { text: '研发费用率从8.0%降至3.2%——研发费用从¥104亿增至¥127亿。管理费用从¥40亿增至¥76亿，主要受员工相关成本增长驱动。', page: 'pp.97, 99' },
  { text: '营业利润率从23.3%升至27.5%——营业利润从¥304亿增至¥1,084亿。2024年实现净利润¥1,124亿（同比+87.3%），得益于上述收入增长和各项费用的综合变动。', page: 'pp.97, 98' },
]

export default function ExpensesPage() {
  return (
    <div className="p-8">
      {/* 页眉 */}
      <div className="flex items-center gap-3 mb-8">
        <PieChart className="w-6 h-6 text-pdd-accent" />
        <h1 className="text-2xl font-bold text-pdd-navy">费用分析</h1>
      </div>

      {/* 费用结构图表 */}
      <div className="bg-white rounded-xl border border-pdd-border p-5 mb-6">
        <h3 className="text-sm font-semibold text-pdd-navy">费用结构占收入比（2022-2024）</h3>
        <p className="text-xs text-pdd-muted mb-3">各项成本费用及营业利润占收入百分比</p>
        <div className="h-80">
          <ExpenseStructureChart />
        </div>
      </div>

      {/* 费用明细表格 */}
      <div className="bg-white rounded-xl border border-pdd-border p-5 mb-6">
        <h3 className="text-sm font-semibold text-pdd-navy mb-4">费用明细（2022-2024）</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-pdd-border">
                <th className="text-left py-2 pr-4 text-pdd-muted font-medium">项目</th>
                <th className="text-right py-2 px-2 text-pdd-muted font-medium">2022(亿)</th>
                <th className="text-right py-2 px-2 text-pdd-muted font-medium">占比</th>
                <th className="text-right py-2 px-2 text-pdd-muted font-medium">2023(亿)</th>
                <th className="text-right py-2 px-2 text-pdd-muted font-medium">占比</th>
                <th className="text-right py-2 px-2 text-pdd-muted font-medium">2024(亿)</th>
                <th className="text-right py-2 pl-2 text-pdd-muted font-medium">占比</th>
              </tr>
            </thead>
            <tbody>
              {items.map((item, i) => {
                const isTotal = item.key === 'total'
                const isProfit = item.key === 'op'
                const cls = isTotal || isProfit ? 'font-semibold' : ''
                return (
                  <tr
                    key={item.key}
                    className={`border-b border-pdd-border/50 ${isTotal ? 'bg-slate-50' : ''} ${isProfit ? 'bg-blue-50/50' : ''}`}
                  >
                    <td className={`py-2.5 pr-4 text-pdd-navy ${cls}`}>{item.label}</td>
                    {rows.map((r) => (
                      <Fragment key={r.year}>
                        <td className={`text-right py-2.5 px-2 text-pdd-navy ${cls}`}>
                          {r[item.key].value}
                        </td>
                        <td className={`text-right py-2.5 px-2 text-pdd-muted ${cls}`}>
                          {typeof r[item.key].pct === 'number' ? `${r[item.key].pct}%` : r[item.key].pct + '%'}
                        </td>
                      </Fragment>
                    ))}
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* 趋势分析 */}
      <div className="bg-white rounded-xl border border-pdd-border p-5">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-semibold text-pdd-navy">趋势分析</h3>
          <span className="text-xs text-pdd-muted">20-F, pp.96-99</span>
        </div>
        <div className="space-y-3">
          {trends.map((t, i) => (
            <div key={i} className="bg-slate-50 p-4 rounded-lg">
              <p className="text-sm text-pdd-navy leading-relaxed">{t.text}</p>
              <span className="text-xs text-pdd-muted/60 mt-1 block text-right">20-F, {t.page}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
