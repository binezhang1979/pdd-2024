'use client'
import ReactECharts from 'echarts-for-react'
import { revenueBreakdown } from '@/data/pdd2024'

export default function RevenueStructureChart() {
  const data2023 = revenueBreakdown[1]
  const data2024 = revenueBreakdown[2]

  const option = {
    tooltip: {
      trigger: 'item',
      backgroundColor: '#0f1a2e',
      textStyle: { color: 'white', fontSize: 11 },
      formatter: (p: { name: string; value: number; percent: number }) =>
        `${p.name}<br/>¥${Math.round(p.value / 100_000)}亿 (${p.percent.toFixed(1)}%)`,
    },
    legend: {
      bottom: 0,
      textStyle: { color: '#64748b', fontSize: 11 },
    },
    series: [
      {
        name: '2023',
        type: 'pie',
        radius: ['30%', '52%'],
        center: ['28%', '45%'],
        data: [
          { value: data2023.onlineMarketing, name: '在线营销', itemStyle: { color: '#e8651a' } },
          { value: data2023.transactionServices, name: '交易服务', itemStyle: { color: '#1a3a5c' } },
        ],
        label: { show: false },
        itemStyle: { borderRadius: 4, borderColor: '#fff', borderWidth: 2 },
      },
      {
        name: '2024',
        type: 'pie',
        radius: ['30%', '52%'],
        center: ['72%', '45%'],
        data: [
          { value: data2024.onlineMarketing, name: '在线营销', itemStyle: { color: '#e8651a' } },
          { value: data2024.transactionServices, name: '交易服务', itemStyle: { color: '#1a3a5c' } },
        ],
        label: { show: false },
        itemStyle: { borderRadius: 4, borderColor: '#fff', borderWidth: 2 },
      },
    ],
    graphic: [
      {
        type: 'text',
        left: '22%',
        top: 8,
        style: { text: '2023', fill: '#8a97a8', fontSize: 12, fontWeight: 500 },
      },
      {
        type: 'text',
        left: '66%',
        top: 8,
        style: { text: '2024', fill: '#8a97a8', fontSize: 12, fontWeight: 500 },
      },
    ],
  }

  return <ReactECharts option={option} style={{ height: '100%', width: '100%' }} />
}
