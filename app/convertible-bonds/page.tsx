'use client'

import { ArrowRightLeft, AlertTriangle } from 'lucide-react'
import { convertibleBonds } from '@/data/pdd2024'

const coreMetrics = [
  { label: '发行总额', value: 'US$20亿' },
  { label: '票面利率', value: '零息（0.00%）' },
  { label: '已回购', value: 'US$12.61亿' },
  { label: '剩余本金', value: 'US$7.39亿' },
]

function formatAmount(amount: number | null) {
  if (amount === null) return null
  const abs = Math.abs(amount)
  const sign = amount < 0 ? '-' : '+'
  if (abs >= 100_000_000) return `${sign}US$${(abs / 100_000_000).toFixed(2)}亿`
  if (abs >= 1_000_000) return `${sign}US$${(abs / 1_000_000).toFixed(2)}百万`
  return `${sign}US$${abs.toLocaleString()}`
}

export default function ConvertibleBondsPage() {
  return (
    <div className="p-8">
      {/* 页眉 */}
      <div className="flex items-center gap-3 mb-8">
        <div className="w-10 h-10 bg-pdd-light rounded-lg flex items-center justify-center">
          <ArrowRightLeft className="w-5 h-5 text-pdd-accent" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-pdd-navy">可转债</h1>
          <p className="text-sm text-pdd-muted">{convertibleBonds.name}</p>
        </div>
      </div>

      {/* 核心信息卡片 */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-5 mb-8">
        {coreMetrics.map((m) => (
          <div key={m.label} className="bg-white rounded-xl border border-pdd-border p-5">
            <div className="text-xs text-pdd-muted mb-1">{m.label}</div>
            <div className="text-2xl font-bold text-pdd-navy">{m.value}</div>
          </div>
        ))}
      </div>

      {/* 详情卡片 */}
      <div className="bg-white rounded-xl border border-pdd-border p-5 mb-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-sm font-semibold text-pdd-navy">债券详情</h2>
          <span className="text-xs text-pdd-muted">{convertibleBonds.page}</span>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div>
            <div className="text-xs text-pdd-muted">发行日期</div>
            <div className="text-sm font-medium text-pdd-navy mt-1">{convertibleBonds.issuanceDate}</div>
            <div className="text-xs text-pdd-muted mt-0.5">含US$2.5亿超额配售</div>
          </div>
          <div>
            <div className="text-xs text-pdd-muted">到期日</div>
            <div className="text-sm font-medium text-pdd-navy mt-1">{convertibleBonds.maturityDate}</div>
          </div>
          <div>
            <div className="text-xs text-pdd-muted">初始转换价格</div>
            <div className="text-sm font-medium text-pdd-navy mt-1">{convertibleBonds.initialConversionPrice}</div>
            <div className="text-xs text-pdd-muted mt-0.5">{convertibleBonds.initialConversionRate}</div>
          </div>
          <div>
            <div className="text-xs text-pdd-muted">2024年末资产负债表</div>
            <div className="text-sm font-medium text-pdd-navy mt-1">
              全部转为流动负债
            </div>
            <div className="text-xs text-pdd-muted mt-0.5">RMB {(convertibleBonds.balanceSheet2024.current / 100_000).toFixed(2)}亿（US$7.27亿）</div>
          </div>
        </div>
      </div>

      {/* 时间线 */}
      <div className="bg-white rounded-xl border border-pdd-border p-5 mb-8">
        <h2 className="text-sm font-semibold text-pdd-navy mb-6">关键事件时间线</h2>
        <div className="relative ml-4">
          <div className="absolute left-0 top-2 bottom-2 border-l-2 border-pdd-border" />
          <div className="space-y-6">
            {convertibleBonds.timeline.map((item, i) => (
              <div key={i} className="relative pl-8">
                {/* 圆点 */}
                <div className="absolute left-0 top-1.5 w-3 h-3 rounded-full bg-pdd-accent border-2 border-white -translate-x-[7px]" />
                <div className="flex items-start gap-3">
                  <span className="text-xs font-mono text-pdd-muted whitespace-nowrap min-w-[72px]">
                    {item.date}
                  </span>
                  <div>
                    <div className="text-sm text-pdd-navy">{item.event}</div>
                    {item.amount !== null && (
                      <span className={`text-xs font-medium mt-0.5 inline-block ${item.amount > 0 ? 'text-pdd-green' : 'text-pdd-red'}`}>
                        {formatAmount(item.amount)}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 风险提示 */}
      <div className="bg-amber-50 rounded-xl border border-amber-200 p-5">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-amber-600" />
            <h2 className="text-sm font-semibold text-amber-800">偿付风险提示</h2>
          </div>
          <span className="text-xs text-pdd-muted">20-F, p.38</span>
        </div>
        <div className="space-y-2 text-sm text-amber-900">
          <p>
            公司可能不具备足够资金履行可转债项下的付款义务，包括到期偿还本金、以现金结算转换、因税务赎回或可选赎回而回购，
            以及在发生根本变化(fundamental change)时应持有人要求回购。
          </p>
          <p>
            作为开曼群岛注册的控股公司，PDD Holdings 本身不直接开展业务运营，
            其现金需求主要依赖中国境内子公司的分红以及VIE实体依据合同安排支付的服务费。
            子公司和VIE为独立法律实体，无法律义务向公司提供分配或垫款。
          </p>
        </div>
      </div>
    </div>
  )
}
