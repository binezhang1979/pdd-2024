'use client'

import { useState, Fragment } from 'react'
import dynamic from 'next/dynamic'
import { BarChart3 } from 'lucide-react'
import { incomeStatement, balanceSheet, cashFlow, shortTermInvestmentBreakdown, cashEquivalentsBreakdown, restrictedCashBreakdown, otherNonCurrentAssetsBreakdown, payableToMerchantsBreakdown, accruedExpensesBreakdown } from '@/data/pdd2024'

const IncomeStatementChart = dynamic(() => import('@/components/charts/IncomeStatementChart'), { ssr: false })
const CashFlowChart = dynamic(() => import('@/components/charts/CashFlowChart'), { ssr: false })
const BalanceSheetChart = dynamic(() => import('@/components/charts/BalanceSheetChart'), { ssr: false })

function toYi(v: number): string {
  return (v / 100_000).toFixed(1)
}

function fmtYi(v: number): string {
  const yi = v / 100_000
  return yi < 0 ? `-\u00A5${Math.abs(yi).toFixed(1)}亿` : `\u00A5${yi.toFixed(1)}亿`
}

function fmtPct(v: number): string {
  return `${v.toFixed(1)}%`
}

type Tab = 'income' | 'balance' | 'cashflow'

export default function FinancialsPage() {
  const [tab, setTab] = useState<Tab>('income')

  const tabs: { key: Tab; label: string }[] = [
    { key: 'income', label: '利润表' },
    { key: 'balance', label: '资产负债表' },
    { key: 'cashflow', label: '现金流量表' },
  ]

  // 利润表行定义
  const incomeRows: { label: string; key: keyof typeof incomeStatement; bold?: boolean; header?: boolean; isRatio?: boolean }[] = [
    { label: '总收入', key: 'totalRevenue', bold: true, header: true },
    { label: '营业成本', key: 'costOfRevenue' },
    { label: '毛利润', key: 'grossProfit', bold: true, header: true },
    { label: '销售费用', key: 'salesMarketing' },
    { label: '管理费用', key: 'generalAdmin' },
    { label: '研发费用', key: 'researchDev' },
    { label: '营业费用合计', key: 'totalOperatingExpenses', bold: true },
    { label: '营业利润', key: 'operatingProfit', bold: true, header: true },
    { label: '利息及投资收入', key: 'interestInvestmentIncome' },
    { label: '其他收入', key: 'otherIncomeNet' },
    { label: '税前利润', key: 'profitBeforeTax', bold: true, header: true },
    { label: '所得税', key: 'incomeTax' },
    { label: '所得税率', key: 'incomeTax', isRatio: true },
    { label: '净利润', key: 'netIncome', bold: true, header: true },
  ]

  // 关键比率计算
  const ratios = incomeStatement.periods.map((_, i) => ({
    grossMargin: ((incomeStatement.grossProfit[i] / incomeStatement.totalRevenue[i]) * 100),
    operatingMargin: ((incomeStatement.operatingProfit[i] / incomeStatement.totalRevenue[i]) * 100),
    netMargin: ((incomeStatement.netIncome[i] / incomeStatement.totalRevenue[i]) * 100),
  }))

  // 资产负债表分组
  const bsGroups: { title: string; rows: { label: string; key: keyof typeof balanceSheet }[]; isTotal?: boolean }[] = [
    {
      title: '流动资产',
      rows: [
        { label: '现金及等价物', key: 'cashAndEquivalents' },
        { label: '受限制现金', key: 'restrictedCash' },
        { label: '应收账款', key: 'receivablesFromPayment' },
        { label: '短期投资', key: 'shortTermInvestments' },
        { label: '关联方应收', key: 'amountsDueFromRelated' },
        { label: '预付款及其他', key: 'prepaymentsAndOther' },
        { label: '流动资产合计', key: 'totalCurrentAssets' },
      ],
    },
    {
      title: '非流动资产',
      rows: [
        { label: '固定资产及软件', key: 'propertyEquipmentSoftware' },
        { label: '无形资产', key: 'intangibleAssets' },
        { label: '使用权资产', key: 'rightOfUseAssets' },
        { label: '递延所得税资产', key: 'deferredTaxAssets' },
        { label: '其他非流动资产', key: 'otherNonCurrentAssets' },
        { label: '非流动资产合计', key: 'totalNonCurrentAssets' },
      ],
    },
    {
      title: '总资产',
      rows: [
        { label: '总资产', key: 'totalAssets' },
      ],
      isTotal: true,
    },
    {
      title: '流动负债',
      rows: [
        { label: '关联方应付', key: 'amountsDueToRelated' },
        { label: '客户预收款', key: 'customerAdvances' },
        { label: '应付商家款', key: 'payableToMerchants' },
        { label: '应计费用', key: 'accruedExpenses' },
        { label: '商家保证金', key: 'merchantDeposits' },
        { label: '可转债（流动）', key: 'convertibleBondsCurrent' },
        { label: '租赁负债（流动）', key: 'leaseliabilitiesCurrent' },
        { label: '流动负债合计', key: 'totalCurrentLiabilities' },
      ],
    },
    {
      title: '非流动负债',
      rows: [
        { label: '可转债（非流动）', key: 'convertibleBondsNonCurrent' },
        { label: '租赁负债（非流动）', key: 'leaseLiabilitiesNonCurrent' },
        { label: '递延所得税负债', key: 'deferredTaxLiabilities' },
        { label: '非流动负债合计', key: 'totalNonCurrentLiabilities' },
      ],
    },
    {
      title: '总负债',
      rows: [
        { label: '总负债', key: 'totalLiabilities' },
      ],
      isTotal: true,
    },
    {
      title: '股东权益',
      rows: [
        { label: '额外实收资本', key: 'additionalPaidInCapital' },
        { label: '累计其他综合收益', key: 'accumulatedOCI' },
        { label: '留存收益', key: 'retainedEarnings' },
        { label: '股东权益合计', key: 'totalShareholdersEquity' },
      ],
    },
  ]

  // 现金流分组
  type CfRow = { label: string; key?: keyof typeof cashFlow; isSubHeader?: boolean }
  const cfGroups: { title: string; rows: CfRow[]; subtotal?: keyof typeof cashFlow }[] = [
    {
      title: '经营活动',
      rows: [
        { label: '净利润', key: 'netIncome' },
        { label: '调整项：', isSubHeader: true },
        { label: '利息费用', key: 'interestExpense' },
        { label: '信用损失准备', key: 'allowanceCreditLosses' },
        { label: '折旧摊销', key: 'depreciationAmort' },
        { label: '递延所得税', key: 'deferredIncomeTax' },
        { label: '使用权资产摊销', key: 'amortizationROU' },
        { label: '利息及投资收益（净额）', key: 'interestInvestmentGainNet' },
        { label: '处置固定资产损失', key: 'lossOnDisposal' },
        { label: '股份支付', key: 'shareBasedComp' },
        { label: '汇兑损益', key: 'fxGainLossOp' },
        { label: '权益法投资损益', key: 'shareOfEquityInvestees' },
        { label: '投资公允价值变动', key: 'fairValueChangeInvestments' },
        { label: '经营性资产负债变动：', isSubHeader: true },
        { label: '应收账款变动', key: 'receivablesChange' },
        { label: '关联方应收变动', key: 'amountsDueFromRelatedChange' },
        { label: '预付款及其他变动', key: 'prepaymentsChange' },
        { label: '客户预收款变动', key: 'customerAdvancesChange' },
        { label: '关联方应付变动', key: 'amountsDueToRelatedChange' },
        { label: '应付商家款变动', key: 'payableToMerchantsChange' },
        { label: '应计费用变动', key: 'accruedExpensesChange' },
        { label: '商家保证金变动', key: 'merchantDepositsChange' },
        { label: '租赁负债变动', key: 'leaseLiabilitiesChange' },
        { label: '短期投资变动', key: 'shortTermInvestmentsChange' },
        { label: '其他非流动资产变动', key: 'otherNonCurrentAssetsChange' },
        { label: '其他非流动负债变动', key: 'otherNonCurrentLiabilitiesChange' },
      ],
      subtotal: 'operatingCashFlow',
    },
    {
      title: '投资活动',
      rows: [
        { label: '购买短期投资', key: 'purchaseShortTermInvestments' },
        { label: '短期投资到期收回', key: 'proceedsShortTermInvestments' },
        { label: '购买可供出售债券', key: 'purchaseAFS' },
        { label: '可供出售债券收回', key: 'proceedsAFS' },
        { label: '购买长期投资', key: 'purchaseLongTermInvestments' },
        { label: '长期投资收回', key: 'proceedsLongTermInvestments' },
        { label: '资本支出', key: 'capex' },
        { label: '处置固定资产收入', key: 'proceedsFromDisposal' },
        { label: '其他', key: 'othersInvesting' },
      ],
      subtotal: 'investingCashFlow',
    },
    {
      title: '筹资活动',
      rows: [
        { label: '回购可转债', key: 'repurchaseConvertibleBonds' },
        { label: '其他', key: 'othersFinancing' },
      ],
      subtotal: 'financingCashFlow',
    },
  ]

  return (
    <div className="p-8 space-y-6">
      {/* 页眉 */}
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 bg-pdd-accent/10 rounded-lg flex items-center justify-center">
          <BarChart3 size={20} className="text-pdd-accent" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-pdd-navy">财务数据</h1>
          <p className="text-pdd-muted text-sm">PDD Holdings 2022-2024 财务报表</p>
        </div>
      </div>

      {/* 指标卡片 */}
      <div className="grid grid-cols-4 gap-4">
        {[
          { label: '2024营收', value: '\u00A53,938亿', change: '+59% YoY' },
          { label: '2024净利润', value: '\u00A51,124亿', change: '+87.3% YoY' },
          { label: '2024毛利率', value: '60.9%', change: '' },
          { label: '2024营业利润率', value: '27.5%', change: '+3.8pp' },
        ].map((m) => (
          <div key={m.label} className="bg-white rounded-xl border border-pdd-border p-5">
            <p className="text-pdd-muted text-xs mb-1">{m.label}</p>
            <p className="text-2xl font-bold text-pdd-navy">{m.value}</p>
            {m.change && <p className="text-pdd-green text-sm font-medium mt-1">{m.change}</p>}
          </div>
        ))}
      </div>

      {/* Tab导航 */}
      <div className="flex gap-1 bg-white rounded-lg border border-pdd-border p-1">
        {tabs.map((t) => (
          <button
            key={t.key}
            onClick={() => setTab(t.key)}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
              tab === t.key
                ? 'bg-pdd-navy text-white'
                : 'text-pdd-muted hover:text-pdd-navy hover:bg-pdd-light'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* 利润表 Tab */}
      {tab === 'income' && (
        <div className="space-y-6">
          {/* 图表 */}
          <div className="bg-white rounded-xl border border-pdd-border p-5">
            <h3 className="text-pdd-navy font-semibold mb-4">收入与利润趋势</h3>
            <div className="h-80">
              <IncomeStatementChart />
            </div>
          </div>

          {/* 详细表格 */}
          <div className="bg-white rounded-xl border border-pdd-border p-5">
            <h3 className="text-pdd-navy font-semibold mb-4">利润表明细（人民币）</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b-2 border-pdd-border">
                    <th className="text-left py-2 px-3 text-pdd-muted font-medium">科目</th>
                    {incomeStatement.periods.map((p) => (
                      <Fragment key={p}>
                        <th className="text-right py-2 px-3 text-pdd-muted font-medium">{p}</th>
                        <th className="text-right py-2 px-3 text-pdd-muted font-medium">占比</th>
                      </Fragment>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {incomeRows.map((row) => {
                    const values = incomeStatement[row.key] as number[]
                    const isTax = row.key === 'incomeTax' && !row.isRatio
                    if (row.isRatio) {
                      // 所得税率行：所得税 / 税前利润
                      return (
                        <tr key="taxRate" className="border-b border-pdd-border/50">
                          <td className="py-2 px-3 text-pdd-navy">{row.label}</td>
                          {incomeStatement.periods.map((_, i) => {
                            const rate = (Math.abs(incomeStatement.incomeTax[i]) / incomeStatement.profitBeforeTax[i]) * 100
                            return (
                              <Fragment key={i}>
                                <td className="py-2 px-3 text-right text-pdd-navy">{fmtPct(rate)}</td>
                                <td className="py-2 px-3 text-right text-pdd-muted"></td>
                              </Fragment>
                            )
                          })}
                        </tr>
                      )
                    }
                    return (
                      <tr
                        key={row.key}
                        className={`border-b border-pdd-border/50 ${row.header ? 'bg-pdd-navy/5' : ''}`}
                      >
                        <td className={`py-2 px-3 text-pdd-navy ${row.bold ? 'font-semibold' : ''}`}>
                          {row.label}
                        </td>
                        {values.map((v, i) => {
                          const pct = (v / incomeStatement.totalRevenue[i]) * 100
                          return (
                            <Fragment key={i}>
                              <td
                                className={`py-2 px-3 text-right ${row.bold ? 'font-semibold' : ''} ${
                                  v < 0 ? 'text-pdd-red' : 'text-pdd-navy'
                                }`}
                              >
                                {fmtYi(v)}
                              </td>
                              <td className="py-2 px-3 text-right text-pdd-muted">
                                {isTax ? '' : fmtPct(pct)}
                              </td>
                            </Fragment>
                          )
                        })}
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>

            {/* 关键比率 */}
            <div className="mt-6 pt-4 border-t border-pdd-border">
              <h4 className="text-pdd-navy font-semibold mb-3">关键比率</h4>
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-pdd-border">
                    <th className="text-left py-2 px-3 text-pdd-muted font-medium">指标</th>
                    {incomeStatement.periods.map((p) => (
                      <th key={p} className="text-right py-2 px-3 text-pdd-muted font-medium">{p}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-pdd-border/50">
                    <td className="py-2 px-3 text-pdd-navy font-medium">毛利率</td>
                    {ratios.map((r, i) => (
                      <td key={i} className="py-2 px-3 text-right text-pdd-green font-medium">{fmtPct(r.grossMargin)}</td>
                    ))}
                  </tr>
                  <tr className="border-b border-pdd-border/50">
                    <td className="py-2 px-3 text-pdd-navy font-medium">营业利润率</td>
                    {ratios.map((r, i) => (
                      <td key={i} className="py-2 px-3 text-right text-pdd-green font-medium">{fmtPct(r.operatingMargin)}</td>
                    ))}
                  </tr>
                  <tr className="border-b border-pdd-border/50">
                    <td className="py-2 px-3 text-pdd-navy font-medium">净利润率</td>
                    {ratios.map((r, i) => (
                      <td key={i} className="py-2 px-3 text-right text-pdd-green font-medium">{fmtPct(r.netMargin)}</td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* 资产负债表 Tab */}
      {tab === 'balance' && (
        <div className="space-y-6">
          <div className="bg-white rounded-xl border border-pdd-border p-5">
            <h3 className="font-semibold text-pdd-navy mb-1">资产分布对比</h3>
            <p className="text-xs text-pdd-muted mb-4">2023年末 vs 2024年末 资产结构对比（人民币）</p>
            <BalanceSheetChart />
          </div>
          <div className="bg-white rounded-xl border border-pdd-border p-5">
          <h3 className="text-pdd-navy font-semibold mb-4">资产负债表（人民币）</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b-2 border-pdd-border">
                  <th className="text-left py-2 px-3 text-pdd-muted font-medium">科目</th>
                  <th className="text-right py-2 px-3 text-pdd-muted font-medium">2023-12-31</th>
                  <th className="text-right py-2 px-3 text-pdd-muted font-medium">占比</th>
                  <th className="text-right py-2 px-3 text-pdd-muted font-medium">2024-12-31</th>
                  <th className="text-right py-2 px-3 text-pdd-muted font-medium">占比</th>
                </tr>
              </thead>
              <tbody>
                {bsGroups.map((group) => (
                  <Fragment key={group.title}>
                    <tr className="bg-pdd-navy/5">
                      <td colSpan={5} className="py-2 px-3 font-semibold text-pdd-navy">{group.title}</td>
                    </tr>
                    {group.rows.map((row) => {
                      const vals = balanceSheet[row.key] as number[]
                      const totalAssets2023 = balanceSheet.totalAssets[0]
                      const totalAssets2024 = balanceSheet.totalAssets[1]
                      const isSubtotal = row.label.includes('合计') || group.isTotal
                      const noteMap: Record<string, { data: typeof shortTermInvestmentBreakdown; title: string }> = {
                        shortTermInvestments: { data: shortTermInvestmentBreakdown, title: 'Note 4: 短期投资明细' },
                        cashAndEquivalents: { data: cashEquivalentsBreakdown, title: 'Note 11: 现金等价物构成' },
                        restrictedCash: { data: restrictedCashBreakdown, title: 'Note 2(g): 受限制现金' },
                        otherNonCurrentAssets: { data: otherNonCurrentAssetsBreakdown, title: 'Note 8: 其他非流动资产明细' },
                        payableToMerchants: { data: payableToMerchantsBreakdown, title: 'Note 13: 应付商家款' },
                        accruedExpenses: { data: accruedExpensesBreakdown, title: 'Note 9: 应计费用明细' },
                      }
                      const note = noteMap[row.key] ?? null
                      const noteData = note?.data ?? null
                      const noteTitle = note?.title ?? ''
                      return (
                        <tr key={row.key} className={`border-b border-pdd-border/50 ${isSubtotal ? 'font-semibold' : ''}`}>
                          <td className={`py-2 px-3 text-pdd-navy ${!isSubtotal ? 'pl-6' : ''}`}>
                            {row.label}
                            {noteData && (
                              <span className="relative inline-block ml-1 group/tip">
                                <span className="text-pdd-accent text-xs cursor-help">ⓘ</span>
                                <div className="hidden group-hover/tip:block absolute left-0 top-full mt-1 z-50 bg-white border border-pdd-border rounded-lg shadow-lg p-4 w-[480px]">
                                  <p className="text-xs font-semibold text-pdd-navy mb-2">
                                    {noteTitle}
                                    <span className="text-pdd-muted font-normal ml-2">年报 {noteData.page}</span>
                                  </p>
                                  <table className="w-full text-xs">
                                    <thead>
                                      <tr className="border-b border-pdd-border">
                                        <th className="text-left py-1 text-pdd-muted">类别</th>
                                        <th className="text-right py-1 text-pdd-muted">2023</th>
                                        <th className="text-right py-1 text-pdd-muted">2024</th>
                                      </tr>
                                    </thead>
                                    <tbody>
                                      {noteData.items.map((item) => (
                                        <tr key={item.label} className="border-b border-pdd-border/30">
                                          <td className="py-1 text-pdd-navy">{item.label}</td>
                                          <td className="py-1 text-right text-pdd-navy">{fmtYi(item.values[0])}</td>
                                          <td className="py-1 text-right text-pdd-navy">{fmtYi(item.values[1])}</td>
                                        </tr>
                                      ))}
                                    </tbody>
                                  </table>
                                </div>
                              </span>
                            )}
                          </td>
                          <td className="py-2 px-3 text-right text-pdd-navy">{fmtYi(vals[0])}</td>
                          <td className="py-2 px-3 text-right text-pdd-muted">{fmtPct((vals[0] / totalAssets2023) * 100)}</td>
                          <td className="py-2 px-3 text-right text-pdd-navy">{fmtYi(vals[1])}</td>
                          <td className="py-2 px-3 text-right text-pdd-muted">{fmtPct((vals[1] / totalAssets2024) * 100)}</td>
                        </tr>
                      )
                    })}
                  </Fragment>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        </div>
      )}

      {/* 现金流量表 Tab */}
      {tab === 'cashflow' && (
        <div className="space-y-6">
          {/* 图表 */}
          <div className="bg-white rounded-xl border border-pdd-border p-5">
            <h3 className="text-pdd-navy font-semibold mb-4">现金流趋势</h3>
            <div className="h-80">
              <CashFlowChart />
            </div>
          </div>

          {/* 表格 */}
          <div className="bg-white rounded-xl border border-pdd-border p-5">
            <h3 className="text-pdd-navy font-semibold mb-4">现金流量表明细（人民币）</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b-2 border-pdd-border">
                    <th className="text-left py-2 px-3 text-pdd-muted font-medium">科目</th>
                    {cashFlow.periods.map((p) => (
                      <th key={p} className="text-right py-2 px-3 text-pdd-muted font-medium">{p}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {cfGroups.map((group) => (
                    <Fragment key={group.title}>
                      <tr className="bg-pdd-navy/5">
                        <td colSpan={4} className="py-2 px-3 font-semibold text-pdd-navy">{group.title}</td>
                      </tr>
                      {group.rows.map((row) => {
                        if (row.isSubHeader) {
                          return (
                            <tr key={row.label} className="border-b border-pdd-border/50">
                              <td colSpan={4} className="py-1.5 px-3 pl-6 text-pdd-muted text-xs italic">{row.label}</td>
                            </tr>
                          )
                        }
                        const vals = cashFlow[row.key!] as number[]
                        return (
                          <tr key={row.key} className="border-b border-pdd-border/50">
                            <td className="py-2 px-3 text-pdd-navy pl-8">{row.label}</td>
                            {vals.map((v, i) => (
                              <td key={i} className={`py-2 px-3 text-right ${v < 0 ? 'text-pdd-red' : 'text-pdd-navy'}`}>
                                {fmtYi(v)}
                              </td>
                            ))}
                          </tr>
                        )
                      })}
                      {group.subtotal && (
                        <tr key={`st-${group.title}`} className="border-b border-pdd-border font-semibold">
                          <td className="py-2 px-3 text-pdd-navy">{group.title}净额</td>
                          {(cashFlow[group.subtotal] as number[]).map((v, i) => (
                            <td key={i} className={`py-2 px-3 text-right ${v < 0 ? 'text-pdd-red' : 'text-pdd-green'}`}>
                              {fmtYi(v)}
                            </td>
                          ))}
                        </tr>
                      )}
                    </Fragment>
                  ))}

                  {/* 底部汇总 */}
                  <tr className="bg-pdd-navy/5">
                    <td colSpan={4} className="py-2 px-3 font-semibold text-pdd-navy">汇总</td>
                  </tr>
                  <tr className="border-b border-pdd-border/50">
                    <td className="py-2 px-3 text-pdd-navy pl-6">汇率影响</td>
                    {cashFlow.fxEffect.map((v, i) => (
                      <td key={i} className={`py-2 px-3 text-right ${v < 0 ? 'text-pdd-red' : 'text-pdd-navy'}`}>
                        {fmtYi(v)}
                      </td>
                    ))}
                  </tr>
                  <tr className="border-b border-pdd-border/50 font-semibold">
                    <td className="py-2 px-3 text-pdd-navy">现金净增加额</td>
                    {cashFlow.netCashChange.map((v, i) => (
                      <td key={i} className={`py-2 px-3 text-right ${v < 0 ? 'text-pdd-red' : 'text-pdd-green'}`}>
                        {fmtYi(v)}
                      </td>
                    ))}
                  </tr>
                  <tr className="border-b border-pdd-border/50">
                    <td className="py-2 px-3 text-pdd-navy pl-6">期初现金余额</td>
                    {cashFlow.cashBeginning.map((v, i) => (
                      <td key={i} className="py-2 px-3 text-right text-pdd-navy">{fmtYi(v)}</td>
                    ))}
                  </tr>
                  <tr className="border-b border-pdd-border font-semibold bg-pdd-navy/5">
                    <td className="py-2 px-3 text-pdd-navy">期末现金余额</td>
                    {cashFlow.cashEnding.map((v, i) => (
                      <td key={i} className="py-2 px-3 text-right text-pdd-navy">{fmtYi(v)}</td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
