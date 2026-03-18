'use client'
import ReactECharts from 'echarts-for-react'
import { expenseAnalysis } from '@/data/pdd2024'

export default function ExpenseStructureChart() {
  const years = expenseAnalysis.map((d) => d.year)

  const option = {
    tooltip: {
      trigger: 'axis',
      backgroundColor: '#0f1a2e',
      textStyle: { color: 'white', fontSize: 11 },
    },
    legend: {
      data: ['成本', '销售费用', '研发', '管理', '营业利润'],
      bottom: 0,
      textStyle: { color: '#ccc' },
    },
    grid: { left: '3%', right: '4%', top: '3%', bottom: '12%', containLabel: true },
    xAxis: {
      type: 'value',
      max: 100,
      axisLabel: {
        color: '#ccc',
        formatter: '{value}%',
      },
    },
    yAxis: {
      type: 'category',
      data: years,
      axisLabel: { color: '#ccc' },
    },
    series: [
      {
        name: '成本',
        type: 'bar',
        stack: 'total',
        data: expenseAnalysis.map((d) => d.costPct),
        itemStyle: { color: '#d94f4f' },
        label: {
          show: true,
          position: 'inside',
          formatter: (p: { value: number }) => `${p.value}%`,
          color: 'white',
          fontSize: 11,
        },
      },
      {
        name: '销售费用',
        type: 'bar',
        stack: 'total',
        data: expenseAnalysis.map((d) => d.salesPct),
        itemStyle: { color: '#e8651a' },
        label: {
          show: true,
          position: 'inside',
          formatter: (p: { value: number }) => `${p.value}%`,
          color: 'white',
          fontSize: 11,
        },
      },
      {
        name: '研发',
        type: 'bar',
        stack: 'total',
        data: expenseAnalysis.map((d) => d.rdPct),
        itemStyle: { color: '#1a3a5c' },
        label: {
          show: true,
          position: 'inside',
          formatter: (p: { value: number }) => `${p.value}%`,
          color: 'white',
          fontSize: 11,
        },
      },
      {
        name: '管理',
        type: 'bar',
        stack: 'total',
        data: expenseAnalysis.map((d) => d.adminPct),
        itemStyle: { color: '#e8b84b' },
        label: {
          show: true,
          position: 'inside',
          formatter: (p: { value: number }) => `${p.value}%`,
          color: 'white',
          fontSize: 11,
        },
      },
      {
        name: '营业利润',
        type: 'bar',
        stack: 'total',
        data: expenseAnalysis.map((d) => d.opPct),
        itemStyle: { color: '#2e8b57' },
        label: {
          show: true,
          position: 'inside',
          formatter: (p: { value: number }) => `${p.value}%`,
          color: 'white',
          fontSize: 11,
        },
      },
    ],
  }

  return <ReactECharts option={option} style={{ height: '100%', width: '100%' }} />
}
