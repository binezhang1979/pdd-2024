'use client'

import { useState } from 'react'
import { Building2, ChevronRight, Users, Shield, Cpu, ShoppingCart, Megaphone, CreditCard, Lock, BookOpen, Sprout, Gavel, Calendar, RefreshCw } from 'lucide-react'
import { pinduoduoPlatform, temuPlatform, duoduoGrocery, platformOperations, entityRevenue } from '@/data/pdd2024'
import Tooltip from '@/components/Tooltip'

const tabs = ['拼多多', 'Temu', '多多买菜', '平台运营'] as const
type Tab = typeof tabs[number]

const vieRevenue = [
  { year: '2022', value: '56.2%' },
  { year: '2023', value: '45.7%' },
  { year: '2024', value: '22.5%', hasNote: true },
]

export default function BusinessPage() {
  const [activeTab, setActiveTab] = useState<Tab>('拼多多')

  return (
    <div className="p-8">
      {/* 页眉 */}
      <div className="mb-8">
        <div className="flex items-center gap-2 mb-1">
          <Building2 size={22} className="text-pdd-accent" />
          <h1 className="text-2xl font-bold text-pdd-navy">业务概况</h1>
        </div>
        <p className="text-sm text-pdd-muted">拼多多、Temu 与多多买菜三大业务平台</p>
      </div>

      {/* Tab 导航 */}
      <div className="flex gap-1 bg-pdd-light rounded-xl p-1 w-fit border border-pdd-border mb-8">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-5 py-2 rounded-lg text-sm font-medium transition-all ${
              activeTab === tab
                ? 'bg-white text-pdd-navy shadow-sm'
                : 'text-pdd-muted hover:text-pdd-navy'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* 拼多多 Tab */}
      {activeTab === '拼多多' && (
        <div className="space-y-6">
          {/* 平台介绍 */}
          <div className="bg-white rounded-xl border border-pdd-border p-5">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-semibold text-pdd-navy">平台介绍</h3>
              <span className="text-xs text-pdd-muted">20-F, p.68</span>
            </div>
            <p className="text-sm text-pdd-muted leading-relaxed">{pinduoduoPlatform.description}</p>
            <p className="text-xs text-pdd-muted mt-2">创立年份：{pinduoduoPlatform.founded}</p>
          </div>

          {/* 核心特色 */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-semibold text-pdd-navy">核心特色</h3>
              <span className="text-xs text-pdd-muted">20-F, p.68-69</span>
            </div>
            <div className="grid grid-cols-3 gap-5">
              {pinduoduoPlatform.features.map((f) => (
                <div key={f.title} className="bg-white rounded-xl border border-pdd-border p-5">
                  <div className="flex items-center justify-between mb-1">
                    <h4 className="text-sm font-semibold text-pdd-navy">{f.title}</h4>
                    {'page' in f && (
                      <span className="text-xs text-pdd-muted">{f.page}</span>
                    )}
                  </div>
                  <p className="text-xs text-pdd-muted leading-relaxed">{f.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* VIE 收入占比 + 实体收入对比 */}
          <div className="grid grid-cols-2 gap-5">
            {/* 左：VIE 占比趋势 */}
            <div className="bg-white rounded-xl border border-pdd-border p-5">
              <div className="flex items-center justify-between mb-1">
                <h3 className="text-sm font-semibold text-pdd-navy">VIE 及其子公司收入占总收入比例</h3>
                <span className="text-xs text-pdd-muted">20-F, p.5</span>
              </div>
              <p className="text-xs text-pdd-muted mb-3">
                占比持续下降主要因 Temu 收入通过海外子公司（非 VIE）入账，并非拼多多平台收入萎缩
              </p>
              <div className="flex items-center gap-4">
                {vieRevenue.map((item, i) => (
                  <div key={item.year} className="flex items-center gap-4">
                    <div className="text-center">
                      <div className="text-lg font-bold text-pdd-navy">
                        {item.value}
                        {'hasNote' in item && (
                          <Tooltip trigger={<span className="text-xs text-pdd-accent ml-0.5 cursor-help">?</span>}>
                            <span className="text-xs text-slate-600">该比例基于抵销前数据计算。由于"其余子公司"中也包含为国内拼多多服务的实体收入，VIE 实际占比可能与拼多多国内业务占比存在差异。详见右侧说明。</span>
                          </Tooltip>
                        )}
                      </div>
                      <div className="text-xs text-pdd-muted">{item.year}</div>
                    </div>
                    {i < vieRevenue.length - 1 && (
                      <ChevronRight size={16} className="text-pdd-muted" />
                    )}
                  </div>
                ))}
                <span className="text-xs text-pdd-red ml-2">持续下降</span>
              </div>
            </div>

            {/* 右：实体分部收入对比 */}
            <div className="bg-white rounded-xl border border-pdd-border p-5">
              <div className="flex items-center justify-between mb-1">
                <h3 className="text-sm font-semibold text-pdd-navy">实体分部收入对比</h3>
                <span className="text-xs text-pdd-muted">20-F, p.14</span>
              </div>
              <p className="text-xs text-pdd-muted mb-3">
                抵消前各实体收入（千元RMB），按年报 Condensed Consolidated Statements
              </p>
              <div className="space-y-2.5">
                {entityRevenue.map((d) => {
                  const viePct = (d.vieAndSubs / d.consolidated * 100).toFixed(1)
                  const otherPct = (d.otherSubs / d.consolidated * 100).toFixed(1)
                  // 抵消前总额用于计算条形宽度
                  const preElimTotal = d.vieAndSubs + d.otherSubs
                  const vieWidth = (d.vieAndSubs / preElimTotal * 100).toFixed(1)
                  const otherWidth = (d.otherSubs / preElimTotal * 100).toFixed(1)
                  return (
                    <div key={d.year}>
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-xs font-medium text-pdd-navy">{d.year}</span>
                        <span className="text-xs text-pdd-muted">合并 ¥{Math.round(d.consolidated / 100_000)}亿</span>
                      </div>
                      <div className="flex h-5 rounded-full overflow-hidden">
                        <div
                          className="flex items-center justify-center text-[10px] font-medium text-white"
                          style={{ width: `${vieWidth}%`, backgroundColor: '#e8651a' }}
                        >
                          {Number(vieWidth) > 20 ? `VIE ¥${Math.round(d.vieAndSubs / 100_000)}亿` : ''}
                        </div>
                        <div
                          className="flex items-center justify-center text-[10px] font-medium text-white"
                          style={{ width: `${otherWidth}%`, backgroundColor: '#1a3a5c' }}
                        >
                          {Number(otherWidth) > 20 ? `其余子公司 ¥${Math.round(d.otherSubs / 100_000)}亿` : ''}
                        </div>
                      </div>
                      <div className="flex justify-between mt-0.5">
                        <span className="text-[10px] text-pdd-muted">VIE {viePct}%</span>
                        <span className="text-[10px] text-pdd-muted">其余子公司 {otherPct}%</span>
                      </div>
                    </div>
                  )
                })}
              </div>
              <div className="flex items-center gap-4 mt-3 pt-2 border-t border-pdd-border/50">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-sm" style={{ backgroundColor: '#e8651a' }} />
                  <span className="text-[10px] text-pdd-muted">VIE及子公司（拼多多/多多买菜）</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-sm flex-shrink-0" style={{ backgroundColor: '#1a3a5c' }} />
                  <Tooltip trigger={<span className="text-[10px] text-pdd-muted">其余子公司（Other Subsidiaries，包含 Temu）</span>}>
                    <span className="text-xs font-semibold text-pdd-navy block mb-1.5">关于"其余子公司"收入的两点说明</span>
                    <div className="text-xs text-slate-600 space-y-2">
                      <div>
                        <span className="font-medium text-pdd-navy">1. 不仅是 Temu</span>
                        <span> — 除 Temu 海外实体（Elementary Innovation、Whaleco 等）外，还包含为国内拼多多平台服务的境内外实体（香港胡桃街、胡桃街上海、深圳前海新之江等），因此其中也含国内主站部分不受外资限制的业务收入。</span>
                      </div>
                      <div>
                        <span className="font-medium text-pdd-navy">2. 含内部交易</span>
                        <span> — 该数据为抵销前金额。2024 年集团内部交易抵销约 ¥711 亿，其中一部分是"其余子公司"与 VIE 之间的内部结算收入，并非全部对外实际收入。</span>
                      </div>
                    </div>
                    <span className="text-[10px] text-pdd-muted block mt-2">来源：20-F, p.14 &amp; 公司架构 p.90</span>
                  </Tooltip>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Temu Tab */}
      {activeTab === 'Temu' && (
        <div className="space-y-6">
          {/* 平台介绍 */}
          <div className="bg-white rounded-xl border border-pdd-border p-5">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-semibold text-pdd-navy">平台介绍</h3>
              <span className="text-xs text-pdd-muted">20-F, p.69</span>
            </div>
            <p className="text-sm text-pdd-muted leading-relaxed">{temuPlatform.description}</p>
            <p className="text-xs text-pdd-muted mt-2">上线时间：{temuPlatform.founded}</p>
          </div>

          {/* 全球扩张时间线 */}
          <div className="bg-white rounded-xl border border-pdd-border p-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-semibold text-pdd-navy">全球扩张时间线</h3>
              <span className="text-xs text-pdd-muted">20-F, p.69</span>
            </div>
            <div className="relative pl-6">
              {/* 竖线 */}
              <div className="absolute left-[7px] top-2 bottom-2 w-0.5 bg-pdd-border" />
              <div className="space-y-5">
                {temuPlatform.expansion.map((e) => (
                  <div key={e.date} className="relative flex items-start gap-4">
                    {/* 圆点 */}
                    <div className="absolute -left-6 top-1 w-3.5 h-3.5 rounded-full bg-pdd-accent border-2 border-white" />
                    <div>
                      <div className="text-xs font-semibold text-pdd-accent">{e.date}</div>
                      <div className="text-sm font-medium text-pdd-navy">{e.region}</div>
                      <div className="text-xs text-pdd-muted">{e.detail}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* 核心特色 */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-semibold text-pdd-navy">核心特色</h3>
              <span className="text-xs text-pdd-muted">20-F, p.69</span>
            </div>
            <div className="grid grid-cols-2 gap-5">
              {temuPlatform.features.map((f) => (
                <div key={f.title} className="bg-white rounded-xl border border-pdd-border p-5">
                  <h4 className="text-sm font-semibold text-pdd-navy mb-1">{f.title}</h4>
                  <p className="text-xs text-pdd-muted leading-relaxed">{f.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* 多多买菜 Tab */}
      {activeTab === '多多买菜' && (
        <div className="space-y-6">
          {/* 服务介绍 */}
          <div className="bg-white rounded-xl border border-pdd-border p-5">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-semibold text-pdd-navy">服务介绍</h3>
              <span className="text-xs text-pdd-muted">20-F, p.68-69</span>
            </div>
            <p className="text-sm text-pdd-muted leading-relaxed">{duoduoGrocery.description}</p>
            <p className="text-xs text-pdd-muted mt-2">上线时间：{duoduoGrocery.launched}</p>
          </div>

          {/* 运营流程 */}
          <div className="bg-white rounded-xl border border-pdd-border p-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-semibold text-pdd-navy">运营流程</h3>
              <span className="text-xs text-pdd-muted">20-F, p.68-69</span>
            </div>
            <div className="flex items-start gap-3">
              {duoduoGrocery.workflow.map((w, i) => (
                <div key={w.step} className="flex items-start gap-3 flex-1">
                  <div className="bg-pdd-light rounded-xl border border-pdd-border p-4 flex-1 text-center">
                    <div className="w-8 h-8 bg-pdd-accent text-white rounded-full flex items-center justify-center text-sm font-bold mx-auto mb-2">
                      {w.step}
                    </div>
                    <h4 className="text-sm font-semibold text-pdd-navy mb-1">{w.title}</h4>
                    <p className="text-xs text-pdd-muted leading-relaxed">{w.desc}</p>
                  </div>
                  {i < duoduoGrocery.workflow.length - 1 && (
                    <ChevronRight size={20} className="text-pdd-muted mt-10 shrink-0" />
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* 特色亮点 */}
          <div className="bg-white rounded-xl border border-pdd-border p-5">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-semibold text-pdd-navy">特色亮点</h3>
              <span className="text-xs text-pdd-muted">20-F, p.68-69</span>
            </div>
            <div className="grid grid-cols-3 gap-3">
              {duoduoGrocery.features.map((f, i) => (
                <div key={i} className="flex items-start gap-2 p-3 bg-pdd-light rounded-lg">
                  <span className="text-pdd-accent font-bold text-sm">{i + 1}</span>
                  <span className="text-sm text-pdd-navy">{f}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* 平台运营 Tab */}
      {activeTab === '平台运营' && (
        <div className="space-y-8">
          {/* 关键指标条 */}
          <div className="grid grid-cols-4 gap-4">
            {[
              { label: '技术团队', value: '8,900+', sub: '工程师', page: 'p.71' },
              { label: '软件著作权', value: '187', sub: '项登记', page: 'p.71' },
              { label: '商标注册', value: '2,667', sub: '项（+1,019 申请中）', page: 'p.71' },
              { label: '农业专项', value: '百亿农研', sub: '2021年8月启动 · 非营利', page: 'p.70' },
            ].map((m) => (
              <div key={m.label} className="bg-white rounded-xl border border-pdd-border p-4">
                <div className="text-xs text-pdd-muted mb-1">{m.label}</div>
                <div className="text-xl font-bold text-pdd-navy">{m.value}</div>
                <div className="text-xs text-pdd-muted">{m.sub} <span className="text-pdd-muted/50">· {m.page}</span></div>
              </div>
            ))}
          </div>

          {/* 生态飞轮图 */}
          <div className="bg-white rounded-xl border border-pdd-border p-6">
            <div className="flex items-center justify-between mb-1">
              <div className="flex items-center gap-2">
                <RefreshCw size={16} className="text-pdd-accent" />
                <h3 className="text-sm font-semibold text-pdd-navy">双边平台飞轮</h3>
              </div>
              <span className="text-xs text-pdd-muted">20-F, p.69-70</span>
            </div>
            <p className="text-xs text-pdd-muted mb-5">买家与商家形成良性循环，规模效应持续强化平台价值</p>
            {/* 顺时针飞轮：买家增长 → 商家入驻 → 更多品类 → 更优价格 → 买家增长 */}
            <div className="flex items-center justify-center">
              <div className="relative w-[520px] h-[280px]">
                {/* 中心 */}
                <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 rounded-full bg-pdd-accent flex items-center justify-center shadow-md z-10">
                  <span className="text-white text-xs font-bold text-center leading-tight">PDD<br/>平台</span>
                </div>
                {/* 四个节点：顺时针排列 上→右→下→左 */}
                {[
                  { label: '买家增长', sub: '口碑传播 + 营销活动', x: 'left-1/2 -translate-x-1/2 top-0', color: 'bg-orange-50 border-orange-200', icon: Users, iconColor: 'text-pdd-accent' },
                  { label: '商家入驻', sub: '规模吸引 + 销售机会', x: 'right-0 top-1/2 -translate-y-1/2', color: 'bg-blue-50 border-blue-200', icon: ShoppingCart, iconColor: 'text-pdd-blue' },
                  { label: '更多品类', sub: '定制化商品与服务', x: 'left-1/2 -translate-x-1/2 bottom-0', color: 'bg-emerald-50 border-emerald-200', icon: Megaphone, iconColor: 'text-pdd-green' },
                  { label: '更优价格', sub: '规模经济 + 竞争力', x: 'left-0 top-1/2 -translate-y-1/2', color: 'bg-amber-50 border-amber-200', icon: Sprout, iconColor: 'text-amber-600' },
                ].map((node) => {
                  const Icon = node.icon
                  return (
                    <div key={node.label} className={`absolute ${node.x} w-[150px] ${node.color} border rounded-xl p-3 text-center`}>
                      <Icon size={16} className={`${node.iconColor} mx-auto mb-1`} />
                      <div className="text-xs font-semibold text-pdd-navy">{node.label}</div>
                      <div className="text-[10px] text-pdd-muted">{node.sub}</div>
                    </div>
                  )
                })}
                {/* 顺时针弧形箭头 SVG — 用椭圆弧适配 520x280 容器 */}
                <svg className="absolute inset-0 w-full h-full" viewBox="0 0 520 280" fill="none">
                  <defs>
                    <marker id="arrowHead" markerWidth="10" markerHeight="8" refX="9" refY="4" orient="auto">
                      <path d="M0,0.5 L9,4 L0,7.5" fill="#e8651a" />
                    </marker>
                  </defs>
                  {/* 中心 260,140 — 椭圆 rx=155 ry=105 — 四段弧各跨约80° 留20°间隙给节点 */}
                  {/* 右上弧：买家(上)→商家(右) 从 ~315° 到 ~35° */}
                  <path d="M 370 52 A 155 105 0 0 1 408 82" stroke="#e8651a" strokeWidth="1.8" strokeDasharray="5 4" markerEnd="url(#arrowHead)" opacity="0.55" />
                  {/* 右下弧：商家(右)→品类(下) 从 ~55° 到 ~135° */}
                  <path d="M 408 198 A 155 105 0 0 1 370 228" stroke="#e8651a" strokeWidth="1.8" strokeDasharray="5 4" markerEnd="url(#arrowHead)" opacity="0.55" />
                  {/* 左下弧：品类(下)→价格(左) 从 ~225° 到 ~145° */}
                  <path d="M 150 228 A 155 105 0 0 1 112 198" stroke="#e8651a" strokeWidth="1.8" strokeDasharray="5 4" markerEnd="url(#arrowHead)" opacity="0.55" />
                  {/* 左上弧：价格(左)→买家(上) 从 ~325° 到 ~215° */}
                  <path d="M 112 82 A 155 105 0 0 1 150 52" stroke="#e8651a" strokeWidth="1.8" strokeDasharray="5 4" markerEnd="url(#arrowHead)" opacity="0.55" />
                </svg>
              </div>
            </div>
          </div>

          {/* 分组一：生态飞轮 */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-1 h-5 rounded-full bg-pdd-accent" />
              <h3 className="text-sm font-bold text-pdd-navy">生态与增长</h3>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {platformOperations.sections
                .filter((s) => ['买家与商家', '营销', '季节性', '竞争格局'].includes(s.title))
                .map((s) => {
                  const iconMap: Record<string, typeof Users> = { '买家与商家': Users, '营销': Megaphone, '季节性': Calendar, '竞争格局': Gavel }
                  const Icon = iconMap[s.title] || Users
                  return (
                    <div key={s.title} className="bg-white rounded-xl border border-pdd-border p-5 border-l-[3px] border-l-pdd-accent">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <Icon size={15} className="text-pdd-accent" />
                          <div>
                            <h4 className="text-sm font-semibold text-pdd-navy">{s.title}</h4>
                            <p className="text-[10px] text-pdd-muted">{s.titleEn}</p>
                          </div>
                        </div>
                        <span className="text-[10px] text-pdd-muted">{s.page}</span>
                      </div>
                      <p className="text-xs text-slate-600 leading-relaxed">{s.desc}</p>
                    </div>
                  )
                })}
            </div>
          </div>

          {/* 分组二：信任与基础设施 */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-1 h-5 rounded-full bg-pdd-blue" />
              <h3 className="text-sm font-bold text-pdd-navy">信任与基础设施</h3>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {platformOperations.sections
                .filter((s) => ['信任与安全', '支付', '数据安全与隐私保护', '知识产权'].includes(s.title))
                .map((s) => {
                  const iconMap: Record<string, typeof Shield> = { '信任与安全': Shield, '支付': CreditCard, '数据安全与隐私保护': Lock, '知识产权': BookOpen }
                  const Icon = iconMap[s.title] || Shield
                  return (
                    <div key={s.title} className="bg-white rounded-xl border border-pdd-border p-5 border-l-[3px] border-l-pdd-blue">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <Icon size={15} className="text-pdd-blue" />
                          <div>
                            <h4 className="text-sm font-semibold text-pdd-navy">{s.title}</h4>
                            <p className="text-[10px] text-pdd-muted">{s.titleEn}</p>
                          </div>
                        </div>
                        <span className="text-[10px] text-pdd-muted">{s.page}</span>
                      </div>
                      <p className="text-xs text-slate-600 leading-relaxed">{s.desc}</p>
                    </div>
                  )
                })}
            </div>
          </div>

          {/* 分组三：社会价值与技术 */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-1 h-5 rounded-full bg-pdd-green" />
              <h3 className="text-sm font-bold text-pdd-navy">社会价值与技术</h3>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {platformOperations.sections
                .filter((s) => ['企业社会责任与农业', '技术'].includes(s.title))
                .map((s) => {
                  const iconMap: Record<string, typeof Sprout> = { '企业社会责任与农业': Sprout, '技术': Cpu }
                  const Icon = iconMap[s.title] || Sprout
                  return (
                    <div key={s.title} className="bg-white rounded-xl border border-pdd-border p-5 border-l-[3px] border-l-pdd-green">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <Icon size={15} className="text-pdd-green" />
                          <div>
                            <h4 className="text-sm font-semibold text-pdd-navy">{s.title}</h4>
                            <p className="text-[10px] text-pdd-muted">{s.titleEn}</p>
                          </div>
                        </div>
                        <span className="text-[10px] text-pdd-muted">{s.page}</span>
                      </div>
                      <p className="text-xs text-slate-600 leading-relaxed">{s.desc}</p>
                    </div>
                  )
                })}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
