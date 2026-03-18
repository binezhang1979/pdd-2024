'use client'

import dynamic from 'next/dynamic'
import { TrendingUp, Megaphone, ShoppingCart } from 'lucide-react'
import { revenueBreakdown } from '@/data/pdd2024'
import Tooltip from '@/components/Tooltip'

const RevenueChart = dynamic(() => import('@/components/charts/RevenueChart'), { ssr: false })

function toYi(v: number): string {
  return (v / 100_000).toFixed(1)
}

export default function RevenuePage() {
  // YoY 增速计算
  const yoyGrowth = revenueBreakdown.map((d, i) => {
    if (i === 0) return null
    return ((d.totalRevenue - revenueBreakdown[i - 1].totalRevenue) / revenueBreakdown[i - 1].totalRevenue * 100).toFixed(1)
  })

  return (
    <div className="p-8 space-y-6">
      {/* 页眉 */}
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 bg-pdd-accent/10 rounded-lg flex items-center justify-center">
          <TrendingUp size={20} className="text-pdd-accent" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-pdd-navy">收入分析</h1>
          <p className="text-pdd-muted text-sm">PDD Holdings 收入结构与增长趋势</p>
        </div>
      </div>

      {/* 概述卡片 */}
      <div className="bg-white rounded-xl border border-pdd-border p-5">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-pdd-navy font-semibold">收入构成概述</h3>
          <span className="text-xs text-pdd-muted">20-F, pp.94-96</span>
        </div>
        <p className="text-pdd-muted text-sm leading-relaxed">
          PDD Holdings 的收入由两部分构成：<span className="text-pdd-accent font-medium">在线营销服务</span>和<span className="text-pdd-accent font-medium">交易服务</span>。
          2024年总收入同比增长59.0%至¥3,938亿，两项收入几乎对半分（在线营销50.3%，交易服务49.7%）。交易服务占比从2022年的21.2%大幅提升至49.7%，
          主要受活跃商家平均交易服务收入增长和活跃商家数量增长驱动。
        </p>
      </div>

      {/* 收入图表 */}
      <div className="bg-white rounded-xl border border-pdd-border p-5">
        <h3 className="text-pdd-navy font-semibold mb-4">收入结构趋势</h3>
        <div className="h-80">
          <RevenueChart />
        </div>
      </div>

      {/* 收入明细表格 */}
      <div className="bg-white rounded-xl border border-pdd-border p-5">
        <h3 className="text-pdd-navy font-semibold mb-4">收入明细</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b-2 border-pdd-border">
                <th className="text-left py-2 px-3 text-pdd-muted font-medium">年份</th>
                <th className="text-right py-2 px-3 text-pdd-muted font-medium">在线营销收入(亿)</th>
                <th className="text-right py-2 px-3 text-pdd-muted font-medium">占比%</th>
                <th className="text-right py-2 px-3 text-pdd-muted font-medium">交易服务收入(亿)</th>
                <th className="text-right py-2 px-3 text-pdd-muted font-medium">占比%</th>
                <th className="text-right py-2 px-3 text-pdd-muted font-medium">总收入(亿)</th>
                <th className="text-right py-2 px-3 text-pdd-muted font-medium">YoY增速</th>
              </tr>
            </thead>
            <tbody>
              {revenueBreakdown.map((d, i) => (
                <tr key={d.year} className="border-b border-pdd-border/50 hover:bg-pdd-light/50">
                  <td className="py-2 px-3 text-pdd-navy font-medium">{d.year}</td>
                  <td className="py-2 px-3 text-right text-pdd-navy">{`\u00A5${toYi(d.onlineMarketing)}`}</td>
                  <td className="py-2 px-3 text-right text-pdd-muted">{d.onlineMarketingPct}%</td>
                  <td className="py-2 px-3 text-right text-pdd-navy">{`\u00A5${toYi(d.transactionServices)}`}</td>
                  <td className="py-2 px-3 text-right text-pdd-muted">{d.transactionServicesPct}%</td>
                  <td className="py-2 px-3 text-right text-pdd-navy font-semibold">{`\u00A5${toYi(d.totalRevenue)}`}</td>
                  <td className="py-2 px-3 text-right text-pdd-green font-medium">
                    {yoyGrowth[i] ? `+${yoyGrowth[i]}%` : '-'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* 两个分析卡片 */}
      <div className="grid grid-cols-2 gap-4">
        {/* 在线营销服务 */}
        <div className="bg-white rounded-xl border border-pdd-border p-5">
          <div className="flex items-center gap-2 mb-3">
            <Megaphone size={18} className="text-pdd-accent" />
            <h3 className="text-pdd-navy font-semibold">在线营销服务</h3>
          </div>
          <p className="text-pdd-muted text-sm leading-relaxed mb-4">
            为商家提供多种在线营销服务：将商品匹配至搜索或浏览结果中的优先位置，按展示或点击向商家收费；同时提供展示营销服务（Display marketing），商家在平台上投放广告，主要按固定价格收费。
            收入取决于平台上数百万活跃商家的自主投放决策。
            <span className="text-xs text-pdd-muted/60 ml-1">20-F, pp.68, 94</span>
          </p>
          <div className="space-y-2">
            <p className="text-xs text-pdd-muted font-medium">增长趋势</p>
            {[
              { year: '2022', value: 1029, color: 'bg-pdd-accent/20', width: 'w-[52%]' },
              { year: '2023', value: 1535, color: 'bg-pdd-accent/40', width: 'w-[78%]' },
              { year: '2024', value: 1979, color: 'bg-pdd-accent/70', width: 'w-full' },
            ].map((d) => (
              <div key={d.year} className="flex items-center gap-3">
                <span className="text-xs text-pdd-muted w-8">{d.year}</span>
                <div className="flex-1 bg-pdd-light rounded-full h-5 overflow-hidden">
                  <div className={`${d.color} h-full rounded-full ${d.width} flex items-center justify-end pr-2`}>
                    <span className="text-xs font-medium text-pdd-navy">{`\u00A5${d.value}亿`}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 交易服务 */}
        <div className="bg-white rounded-xl border border-pdd-border p-5">
          <div className="flex items-center gap-2 mb-3">
            <ShoppingCart size={18} className="text-pdd-accent" />
            <h3 className="text-pdd-navy font-semibold">交易服务</h3>
          </div>
          <p className="text-pdd-muted text-sm leading-relaxed mb-4">
            向商家收取交易相关服务费用，费率并非固定，取决于服务类型、商品类别、商家交易表现及消费场景等因素。
            增长主要受活跃商家平均交易服务收入提升（2023年¥6,627→2024年¥12,399）及活跃商家数量增长（14.2M→15.8M）驱动。
            <span className="text-xs text-pdd-muted/60 ml-1">20-F, pp.94-96</span>
          </p>
          <div className="space-y-2">
            <p className="text-xs text-pdd-muted font-medium">增长趋势（占比从21.2%升至49.7%）</p>
            {[
              { year: '2022', value: 276, color: 'bg-pdd-navy/20', width: 'w-[14%]' },
              { year: '2023', value: 941, color: 'bg-pdd-navy/40', width: 'w-[48%]' },
              { year: '2024', value: 1959, color: 'bg-pdd-navy/70', width: 'w-full' },
            ].map((d) => (
              <div key={d.year} className="flex items-center gap-3">
                <span className="text-xs text-pdd-muted w-8">{d.year}</span>
                <div className="flex-1 bg-pdd-light rounded-full h-5 overflow-hidden">
                  <div className={`${d.color} h-full rounded-full ${d.width} flex items-center justify-end pr-2`}>
                    <span className="text-xs font-medium text-pdd-navy">{`\u00A5${d.value}亿`}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 趋势分析 */}
      <div className="bg-slate-50 rounded-lg p-4">
        <div className="flex items-center justify-between mb-2">
          <h4 className="text-pdd-navy font-semibold">趋势分析</h4>
          <span className="text-xs text-pdd-muted">20-F, pp.94-96</span>
        </div>
        <div className="text-sm text-pdd-muted leading-relaxed space-y-2">
          <div>
            <strong className="text-pdd-navy">收入结构深度转型：</strong>
            2022年在线营销服务占收入的78.8%，到2024年降至50.3%，而交易服务从21.2%升至49.7%。
            这一结构性变化主要受活跃商家平均交易服务收入提升及活跃商家数量增长驱动，背后是平台持续向商家推广多元化的
            <Tooltip trigger="增值服务">
              <span className="text-xs font-semibold text-pdd-navy block mb-1.5">平台增值服务（Value-added Services）</span>
              <ul className="text-xs text-slate-600 space-y-1.5">
                <li><span className="font-medium text-pdd-navy">履约与物流支持</span> — 仓储履约服务（如多多买菜）、电子面单系统、包裹追踪等</li>
                <li><span className="font-medium text-pdd-navy">数字化运营工具</span> — 库存预测、供应链追踪、商品展示优化、ROI分析、异常订单预警等</li>
                <li><span className="font-medium text-pdd-navy">C2M 产品研发</span> — 基于消费者数据向工厂型商家提供产品偏好洞察，支持定制化生产与自主品牌建设</li>
                <li><span className="font-medium text-pdd-navy">商家培训与咨询</span> — 通过"多多大学"提供店铺管理、用户行为分析、营销工具使用等培训</li>
                <li><span className="font-medium text-pdd-navy">品质检测与认证</span> — 针对农产品等品类提供质检方案，认证商品获优先流量与溢价</li>
              </ul>
              <span className="text-[10px] text-pdd-muted block mt-2">来源：财报及财报电话会议披露</span>
            </Tooltip>
            。
          </div>
          <p>
            <strong className="text-pdd-navy">增速差异显著：</strong>
            交易服务2023年同比增长241%，2024年继续增长108%，远超在线营销服务的增速（2023年49%、2024年29%）。
            增长主要驱动因素为活跃商家平均交易服务收入从¥6,627升至¥12,399，以及活跃商家数量从14.2M增至15.8M。
          </p>
          <p>
            <strong className="text-pdd-navy">总收入高速增长：</strong>
            总收入从2022年的1,306亿增至2024年的3,938亿，两年间增长超2倍，CAGR约74%。
            公司在保持高增速的同时，收入来源更加多元化，降低了对单一业务的依赖。
          </p>
        </div>
      </div>
    </div>
  )
}
