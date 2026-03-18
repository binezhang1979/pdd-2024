'use client'
import ReactECharts from 'echarts-for-react'
import { cashFlow } from '@/data/pdd2024'

export default function CashFlowChart() {
  const option = {
    tooltip: {
      trigger: 'axis',
      backgroundColor: '#0f1a2e',
      textStyle: { color: 'white', fontSize: 11 },
      valueFormatter: (v: number) => `¥${(v / 100_000).toFixed(1)}亿`,
    },
    legend: {
      data: ['经营现金流', '投资现金流', '筹资现金流'],
      bottom: 0,
      textStyle: { color: '#ccc' },
    },
    grid: { left: '3%', right: '4%', top: 40, bottom: 40, containLabel: true },
    xAxis: {
      type: 'category',
      data: cashFlow.periods,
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
        name: '经营现金流',
        type: 'bar',
        data: cashFlow.operatingCashFlow,
        itemStyle: { color: '#2e8b57', borderRadius: [4, 4, 0, 0] },
        label: {
          show: true,
          position: 'top',
          formatter: (p: { value: number }) => `${Math.round(p.value / 100_000)}亿`,
          color: '#ccc',
          fontSize: 11,
        },
      },
      {
        name: '投资现金流',
        type: 'bar',
        data: cashFlow.investingCashFlow,
        itemStyle: { color: '#d94f4f', borderRadius: [0, 0, 4, 4] },
        label: {
          show: true,
          position: 'bottom',
          formatter: (p: { value: number }) => `${Math.round(p.value / 100_000)}亿`,
          color: '#ccc',
          fontSize: 11,
        },
      },
      {
        name: '筹资现金流',
        type: 'bar',
        data: cashFlow.financingCashFlow,
        itemStyle: {
          color: '#1a3a5c',
          borderRadius: (params: { value: number }) =>
            params.value >= 0 ? [4, 4, 0, 0] : [0, 0, 4, 4],
        },
        label: {
          show: true,
          position: (params: { value: number }) =>
            params.value >= 0 ? 'top' : 'bottom',
          formatter: (p: { value: number }) => `${Math.round(p.value / 100_000)}亿`,
          color: '#ccc',
          fontSize: 11,
        },
      },
    ],
  }

  return <ReactECharts option={option} style={{ height: '100%', width: '100%' }} />
}
