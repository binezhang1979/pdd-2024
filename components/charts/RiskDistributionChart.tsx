'use client'
import ReactECharts from 'echarts-for-react'
import { riskFactors } from '@/data/pdd2024'

const colorMap: Record<string, string> = {
  '业务与行业风险': '#d94f4f',
  '公司架构风险': '#e8651a',
  '跨境经营风险': '#f97316',
  '中国经营风险': '#e8b84b',
  'ADS相关风险': '#2e8b57',
}

export default function RiskDistributionChart() {
  const data = riskFactors.map((rf) => ({
    name: rf.category,
    value: rf.items.length,
  }))

  const option = {
    tooltip: {
      trigger: 'item',
      backgroundColor: '#0f1a2e',
      textStyle: { color: 'white', fontSize: 11 },
      formatter: (p: { name: string; value: number; percent: number }) =>
        `${p.name}<br/>${p.value} 项（${p.percent.toFixed(1)}%）`,
    },
    legend: {
      bottom: 0,
      itemWidth: 12,
      itemHeight: 12,
      itemGap: 14,
      textStyle: { color: '#64748b', fontSize: 11 },
    },
    series: [
      {
        type: 'pie',
        radius: ['42%', '72%'],
        center: ['50%', '38%'],
        avoidLabelOverlap: true,
        itemStyle: {
          borderRadius: 4,
          borderColor: '#fff',
          borderWidth: 2,
          color: (p: { name: string }) => colorMap[p.name] || '#8a97a8',
        },
        label: {
          show: true,
          formatter: '{c} 项',
          fontSize: 12,
          color: '#334155',
        },
        labelLine: { length: 12, length2: 8 },
        data,
      },
    ],
  }

  return <ReactECharts option={option} style={{ height: '100%', width: '100%' }} />
}
