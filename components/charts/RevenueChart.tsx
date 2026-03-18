'use client'
import ReactECharts from 'echarts-for-react'
import { revenueBreakdown } from '@/data/pdd2024'

function yoy(arr: number[], i: number): string {
  if (i === 0) return ''
  const prev = arr[i - 1]
  if (prev === 0) return ''
  const pct = ((arr[i] - prev) / Math.abs(prev)) * 100
  return `${pct >= 0 ? '+' : ''}${pct.toFixed(0)}%`
}

function makeLabel(data: number[], color: string) {
  return {
    show: true,
    position: 'top' as const,
    formatter: (p: { value: number; dataIndex: number }) => {
      const val = `${Math.round(p.value / 100_000)}亿`
      const y = yoy(data, p.dataIndex)
      return y ? `${val}\n{yoy|${y}}` : val
    },
    color: '#ccc',
    fontSize: 11,
    rich: {
      yoy: { color, fontSize: 10, lineHeight: 16 },
    },
  }
}

export default function RevenueChart() {
  const years = revenueBreakdown.map((d) => d.year)
  const marketing = revenueBreakdown.map((d) => d.onlineMarketing)
  const transaction = revenueBreakdown.map((d) => d.transactionServices)

  const option = {
    tooltip: {
      trigger: 'axis',
      backgroundColor: '#0f1a2e',
      textStyle: { color: 'white', fontSize: 11 },
      valueFormatter: (v: number) => `¥${(v / 100_000).toFixed(1)}亿`,
    },
    legend: {
      data: ['在线营销服务', '交易服务'],
      bottom: 0,
      textStyle: { color: '#ccc' },
    },
    grid: { left: '3%', right: '4%', top: 50, bottom: 40, containLabel: true },
    xAxis: {
      type: 'category',
      data: years,
      axisLabel: { color: '#ccc' },
    },
    yAxis: {
      type: 'value',
      axisLabel: {
        color: '#ccc',
        formatter: (v: number) => `${Math.round(v / 100_000)}亿`,
      },
    },
    series: [
      {
        name: '在线营销服务',
        type: 'bar',
        data: marketing,
        itemStyle: { color: '#e8651a', borderRadius: [4, 4, 0, 0] },
        label: makeLabel(marketing, '#e8651a'),
      },
      {
        name: '交易服务',
        type: 'bar',
        data: transaction,
        itemStyle: { color: '#1a3a5c', borderRadius: [4, 4, 0, 0] },
        label: makeLabel(transaction, '#1a3a5c'),
      },
    ],
  }

  return <ReactECharts option={option} style={{ height: '100%', width: '100%' }} />
}
