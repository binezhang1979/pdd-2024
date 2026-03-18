'use client'

import ReactECharts from 'echarts-for-react'
import { balanceSheet } from '@/data/pdd2024'

const COLORS = {
  '现金及等价物': '#e8b84b',
  '受限制现金':   '#1a3a5c',
  '短期投资':     '#2e8b57',
  '其他流动资产': '#2563eb',
  '其他非流动资产': '#8a97a8',
} as const

function computePieData(idx: number) {
  const cash = balanceSheet.cashAndEquivalents[idx]
  const restricted = balanceSheet.restrictedCash[idx]
  const shortTerm = balanceSheet.shortTermInvestments[idx]
  const total = balanceSheet.totalAssets[idx]
  const otherCurrent = balanceSheet.totalCurrentAssets[idx] - cash - restricted - shortTerm
  const otherNonCurrent = balanceSheet.totalNonCurrentAssets[idx]

  return [
    { name: '现金及等价物', value: +(cash / 100_000).toFixed(1) },
    { name: '受限制现金',   value: +(restricted / 100_000).toFixed(1) },
    { name: '短期投资',     value: +(shortTerm / 100_000).toFixed(1) },
    { name: '其他流动资产', value: +(otherCurrent / 100_000).toFixed(1) },
    { name: '其他非流动资产', value: +(otherNonCurrent / 100_000).toFixed(1) },
  ].filter(d => d.value > 0)
}

function buildOption(data: ReturnType<typeof computePieData>, period: string) {
  const total = data.reduce((s, d) => s + d.value, 0)
  return {
    tooltip: {
      trigger: 'item',
      formatter: (p: any) => `${p.name}<br/>\u00A5${p.value.toFixed(1)}亿<br/>${p.percent}%`,
      backgroundColor: '#0f1a2e',
      borderColor: '#1a3a5c',
      textStyle: { color: '#fff', fontSize: 12 },
    },
    legend: {
      orient: 'vertical' as const,
      right: 0,
      top: 'middle',
      textStyle: { color: '#1a2535', fontSize: 11 },
      icon: 'roundRect',
      itemWidth: 10,
      itemHeight: 10,
      formatter: (name: string) => {
        const item = data.find(d => d.name === name)
        const pct = item ? ((item.value / total) * 100).toFixed(1) : '0'
        const val = item ? `¥${item.value.toFixed(1)}亿` : ''
        return `${name}  ${val}  ${pct}%`
      },
    },
    graphic: [{
      type: 'text',
      left: '26%',
      top: 8,
      style: {
        text: period,
        fontSize: 13,
        fontWeight: 'bold',
        fill: '#0f1a2e',
        textAlign: 'center',
      },
    }],
    series: [{
      type: 'pie',
      radius: ['45%', '70%'],
      center: ['28%', '52%'],
      data: data.map(d => ({
        name: d.name,
        value: d.value,
        itemStyle: { color: COLORS[d.name as keyof typeof COLORS] },
      })),
      label: { show: false },
      emphasis: {
        itemStyle: { shadowBlur: 10, shadowColor: 'rgba(0,0,0,0.1)' },
      },
    }],
  }
}

export default function BalanceSheetChart() {
  const data2023 = computePieData(0)
  const data2024 = computePieData(1)
  const total2023 = data2023.reduce((s, d) => s + d.value, 0).toFixed(1)
  const total2024 = data2024.reduce((s, d) => s + d.value, 0).toFixed(1)

  return (
    <div className="grid grid-cols-2 gap-6">
      <div>
        <div className="h-56">
          <ReactECharts option={buildOption(data2023, '2023.12')} style={{ height: '100%', width: '100%' }} />
        </div>
        <div className="text-center -mt-2">
          <span className="text-lg font-bold text-pdd-navy">¥{total2023}亿</span>
          <span className="text-xs text-pdd-muted ml-1.5">总资产</span>
        </div>
      </div>
      <div>
        <div className="h-56">
          <ReactECharts option={buildOption(data2024, '2024.12')} style={{ height: '100%', width: '100%' }} />
        </div>
        <div className="text-center -mt-2">
          <span className="text-lg font-bold text-pdd-navy">¥{total2024}亿</span>
          <span className="text-xs text-pdd-muted ml-1.5">总资产</span>
        </div>
      </div>
    </div>
  )
}
