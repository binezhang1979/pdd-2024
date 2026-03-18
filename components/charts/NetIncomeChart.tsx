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

export default function NetIncomeChart() {
  const data = incomeStatement.netIncome
  const option = {
    tooltip: {
      trigger: 'axis',
      backgroundColor: '#0f1a2e',
      textStyle: { color: 'white', fontSize: 11 },
      valueFormatter: (v: number) => `¥${(v / 100_000).toFixed(1)}亿`,
    },
    grid: { left: '3%', right: '4%', top: 40, bottom: '3%', containLabel: true },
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
        name: '净利润',
        type: 'bar',
        data,
        itemStyle: {
          borderRadius: [4, 4, 0, 0],
          color: {
            type: 'linear',
            x: 0, y: 0, x2: 0, y2: 1,
            colorStops: [
              { offset: 0, color: '#e8b84b' },
              { offset: 1, color: '#b8882b' },
            ],
          },
        },
        label: {
          show: true,
          position: 'top',
          formatter: (p: { value: number; dataIndex: number }) => {
            const val = `${Math.round(p.value / 100_000)}亿`
            const y = yoy(data, p.dataIndex)
            return y ? `${val}\n{yoy|${y}}` : val
          },
          color: '#ccc',
          fontSize: 11,
          rich: {
            yoy: { color: '#e8b84b', fontSize: 10, lineHeight: 16 },
          },
        },
      },
    ],
  }

  return <ReactECharts option={option} style={{ height: '100%', width: '100%' }} />
}
