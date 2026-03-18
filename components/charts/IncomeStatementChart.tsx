'use client'
import ReactECharts from 'echarts-for-react'
import { incomeStatement } from '@/data/pdd2024'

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

export default function IncomeStatementChart() {
  const option = {
    tooltip: {
      trigger: 'axis',
      backgroundColor: '#0f1a2e',
      textStyle: { color: 'white', fontSize: 11 },
      valueFormatter: (v: number) => `¥${(v / 100_000).toFixed(1)}亿`,
    },
    legend: {
      data: ['总收入', '毛利润', '净利润'],
      top: 0,
      textStyle: { color: '#ccc' },
    },
    grid: { left: '3%', right: '4%', top: 60, bottom: '3%', containLabel: true },
    xAxis: {
      type: 'category',
      data: incomeStatement.periods,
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
        name: '总收入',
        type: 'bar',
        data: incomeStatement.totalRevenue,
        itemStyle: { color: '#e8651a', borderRadius: [4, 4, 0, 0] },
        label: makeLabel(incomeStatement.totalRevenue, '#e8651a'),
      },
      {
        name: '毛利润',
        type: 'bar',
        data: incomeStatement.grossProfit,
        itemStyle: { color: '#e8b84b', borderRadius: [4, 4, 0, 0] },
        label: makeLabel(incomeStatement.grossProfit, '#e8b84b'),
      },
      {
        name: '净利润',
        type: 'bar',
        data: incomeStatement.netIncome,
        itemStyle: { color: '#2e8b57', borderRadius: [4, 4, 0, 0] },
        label: makeLabel(incomeStatement.netIncome, '#2e8b57'),
      },
    ],
  }

  return <ReactECharts option={option} style={{ height: '100%', width: '100%' }} />
}
