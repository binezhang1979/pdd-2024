'use client'

import dynamic from 'next/dynamic'
import { AlertTriangle } from 'lucide-react'
import { riskFactors } from '@/data/pdd2024'

const RevenueChart = dynamic(() => import('@/components/charts/RevenueChart'), { ssr: false })
const NetIncomeChart = dynamic(() => import('@/components/charts/NetIncomeChart'), { ssr: false })

// 每类风险中标注为"关键"的条目（与风险因素页一致）
const keyRiskItems: Record<string, string[]> = {
  '业务与行业风险': [
    '历史业绩不代表未来，无法保证维持增长率',
    '依赖第三方物流和仓储服务，中断将严重损害业务',
    '面临激烈竞争，可能失去市场份额',
  ],
  '公司架构风险': [
    'PRC 政府认定 VIE 合同安排不合规，ADS 可能贬值或变为无价值',
  ],
  '跨境经营风险': [
    '全球扩张进入不熟悉市场，面临多重风险',
    '受多个司法管辖区大量法律法规约束，合规成本高',
    '国际贸易投资政策变化和国际关系紧张可能严重影响业务',
  ],
  '中国经营风险': [
    '大量资产和运营位于中国，受政治经济社会条件重大影响',
    'PCAOB 审计检查与 HFCAA 退市风险',
  ],
  'ADS相关风险': [
    'ADS 交易价格可能大幅波动',
  ],
}

const metrics = [
  { label: '总收入', value: '3,938亿', change: 59.0, positive: true },
  { label: '净利润', value: '1,124亿', change: 87.3, positive: true },
  { label: '营业利润', value: '1,084亿', change: 84.7, positive: true },
  { label: '营业利润率', value: '27.5%', change: 3.8, positive: true, suffix: 'pp' },
  { label: '净利润率', value: '28.5%', change: 4.3, positive: true, suffix: 'pp' },
  { label: '基本EPS', value: '¥20.31', change: 83.3, positive: true },
  { label: '总资产', value: '5,050亿', change: 45.1, positive: true },
  { label: '经营现金流', value: '1,219亿', change: 29.5, positive: true },
  { label: '交易服务收入', value: '1,959亿', change: 108.2, positive: true },
]

const levelStyle = {
  high: { label: '高', color: '#d94f4f', bg: '#fef2f2' },
  medium: { label: '中', color: '#f97316', bg: '#fff7ed' },
  low: { label: '低', color: '#2e8b57', bg: '#f0fdf4' },
}

export default function OverviewPage() {
  return (
    <div className="p-8">
      {/* 页眉 */}
      <div className="flex items-start justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-pdd-navy">PDD Holdings · 2024 年报摘要</h1>
          <p className="text-sm text-pdd-muted mt-1">SEC 20-F Filing · 截至 2024年12月31日 · 金额单位：人民币</p>
        </div>
        <span className="px-3 py-1.5 bg-pdd-navy text-white text-xs font-medium rounded-lg">NASDAQ: PDD</span>
      </div>

      {/* 指标卡片 3x3 */}
      <div className="grid grid-cols-3 gap-5 mb-8">
        {metrics.map((m) => (
          <div key={m.label} className="bg-white rounded-xl border border-pdd-border p-5">
            <div className="text-xs text-pdd-muted mb-1">{m.label}</div>
            <div className="text-2xl font-bold text-pdd-navy">{m.value}</div>
            <div className={`text-xs mt-1 ${m.positive ? 'text-pdd-green' : 'text-pdd-red'}`}>
              {m.positive ? '▲' : '▼'} {m.change}%{m.suffix || ''} YoY
            </div>
          </div>
        ))}
      </div>

      {/* 图表 */}
      <div className="grid grid-cols-2 gap-5 mb-8">
        <div className="bg-white rounded-xl border border-pdd-border p-5">
          <h3 className="text-sm font-semibold text-pdd-navy">收入趋势（2022-2024）</h3>
          <p className="text-xs text-pdd-muted mb-3">区分在线营销服务与交易服务（亿元）</p>
          <div className="h-72">
            <RevenueChart />
          </div>
        </div>

        <div className="bg-white rounded-xl border border-pdd-border p-5">
          <h3 className="text-sm font-semibold text-pdd-navy">净利润趋势（2022-2024）</h3>
          <p className="text-xs text-pdd-muted mb-3">净利润（亿元）</p>
          <div className="h-72">
            <NetIncomeChart />
          </div>
        </div>
      </div>

      {/* 主要风险因素 */}
      <div className="bg-white rounded-xl border border-pdd-border p-6">
        <div className="flex items-center gap-2 mb-5">
          <AlertTriangle size={18} className="text-pdd-accent" />
          <h3 className="text-base font-bold text-pdd-navy">风险因素摘要</h3>
        </div>
        <div className="grid grid-cols-2 gap-4">
          {riskFactors.map((rf) => {
            const style = levelStyle[rf.level]
            return (
              <div key={rf.category} className="border border-pdd-border rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-semibold text-pdd-navy text-sm">{rf.category}</h4>
                  <span
                    className="text-xs font-medium px-2 py-0.5 rounded-full border"
                    style={{ color: style.color, borderColor: style.color, backgroundColor: style.bg }}
                  >
                    {style.label}
                  </span>
                </div>
                {(keyRiskItems[rf.category] ?? []).length > 0 && (
                  <ul className="space-y-1 mb-2">
                    {(keyRiskItems[rf.category] ?? []).map((item, i) => (
                      <li key={i} className="text-xs text-pdd-navy flex items-start gap-1.5">
                        <span className="text-pdd-red mt-0.5">•</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                )}
                <p className="text-xs text-pdd-accent">
                  共 {rf.items.length} 项 · 关键 {(keyRiskItems[rf.category] ?? []).length} 项 · {rf.page}+
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
