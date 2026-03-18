'use client'

import { useState } from 'react'
import { Landmark } from 'lucide-react'
import {
  shareholderStructure,
  shareCapital,
  dividendPolicy,
  directors,
  pddPartnership,
  employeeData,
  relatedPartyTransactions,
} from '@/data/pdd2024'

const tabs = ['股权结构', '管理层', 'PDD Partnership', '员工与激励', '关联方交易'] as const
type Tab = (typeof tabs)[number]

function ShareStructureTab() {
  return (
    <div className="space-y-6">
      {/* 股本信息 */}
      <div className="bg-white rounded-xl border border-pdd-border p-5">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-semibold text-pdd-navy">股本信息</h3>
          <span className="text-xs text-pdd-muted">20-F, p.1</span>
        </div>
        <div className="grid grid-cols-4 gap-4">
          <div>
            <div className="text-xs text-pdd-muted mb-1">总股本（Class A）</div>
            <div className="text-lg font-bold text-pdd-navy">{shareCapital.classA.toLocaleString()}</div>
            <div className="text-xs text-pdd-muted">截至 2024-12-31</div>
          </div>
          <div>
            <div className="text-xs text-pdd-muted mb-1">Class B</div>
            <div className="text-lg font-bold text-pdd-navy">无</div>
            <div className="text-xs text-pdd-muted">已全部转换为 Class A</div>
          </div>
          <div>
            <div className="text-xs text-pdd-muted mb-1">ADS 比例</div>
            <div className="text-lg font-bold text-pdd-navy">{shareCapital.adsRatio}</div>
            <div className="text-xs text-pdd-muted">面值 {shareCapital.parValue}/股</div>
          </div>
          <div>
            <div className="text-xs text-pdd-muted mb-1">股东表基准股本</div>
            <div className="text-lg font-bold text-pdd-navy">{shareCapital.classAMar2025.toLocaleString()}</div>
            <div className="text-xs text-pdd-muted">截至 2025-03-31</div>
          </div>
        </div>
      </div>

      {/* 主要股东 */}
      <div className="bg-white rounded-xl border border-pdd-border p-5">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-semibold text-pdd-navy">主要股东（截至2025年3月31日）</h3>
          <span className="text-xs text-pdd-muted">20-F, p.114</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-pdd-border">
                <th className="text-left py-2 pr-4 text-pdd-muted font-medium">股东</th>
                <th className="text-right py-2 px-2 text-pdd-muted font-medium">持股数量</th>
                <th className="text-right py-2 px-2 text-pdd-muted font-medium whitespace-nowrap">持股比例</th>
                <th className="text-left py-2 pl-4 text-pdd-muted font-medium">说明</th>
              </tr>
            </thead>
            <tbody>
              {shareholderStructure.map((s) => (
                <tr key={s.name} className="border-b border-pdd-border/50">
                  <td className="py-2.5 pr-4 text-pdd-navy font-medium">{s.name}</td>
                  <td className="text-right py-2.5 px-2 text-pdd-navy">{s.shares.toLocaleString()}</td>
                  <td className="text-right py-2.5 px-2 text-pdd-accent font-semibold whitespace-nowrap">{s.pct}%</td>
                  <td className="py-2.5 pl-4 text-pdd-muted text-xs">{s.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* 股利与回购政策 */}
      <div className="bg-white rounded-xl border border-pdd-border p-5">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-sm font-semibold text-pdd-navy">股利与回购政策</h3>
          <span className="text-xs text-pdd-muted">{dividendPolicy.page}</span>
        </div>
        <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
          <p className="text-sm text-pdd-navy leading-relaxed">{dividendPolicy.note}</p>
          <p className="text-xs text-pdd-muted mt-2">
            年报 &quot;Purchases of Equity Securities by the Issuer&quot; 章节标注 &quot;Not applicable&quot;（p.132），未披露股票回购执行数据。
          </p>
        </div>
      </div>
    </div>
  )
}

function ManagementTab() {
  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <p className="text-xs text-pdd-muted">以下信息截至年报提交日（2025年4月28日）</p>
        <span className="text-xs text-pdd-muted">20-F, pp.106-108</span>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {directors.map((d) => (
          <div key={d.name} className="bg-white rounded-xl border border-pdd-border p-5">
            <div className="flex items-start justify-between mb-2">
              <div>
                <h4 className="text-sm font-semibold text-pdd-navy">{d.name}</h4>
                <p className="text-xs text-pdd-accent font-medium mt-0.5">{d.title}</p>
              </div>
              {d.age > 0 && (
                <span className="text-xs text-pdd-muted bg-slate-100 px-2 py-0.5 rounded">{d.age} 岁</span>
              )}
            </div>
            {d.since && <p className="text-xs text-pdd-muted mb-1">任职起始：{d.since}年</p>}
            {d.bio && <p className="text-xs text-pdd-muted leading-relaxed">{d.bio}</p>}
          </div>
        ))}
      </div>
    </div>
  )
}

const toYi = (v: number) => (v / 100_000).toFixed(1)

const sbcCategoryLabels = [
  { key: 'costOfRevenue' as const, label: '营业成本' },
  { key: 'salesMarketing' as const, label: '销售费用' },
  { key: 'generalAdmin' as const, label: '管理费用' },
  { key: 'researchDev' as const, label: '研发费用' },
]

function EmployeeTab() {
  const latest = employeeData.headcount[employeeData.headcount.length - 1]
  const prev = employeeData.headcount[employeeData.headcount.length - 2]
  const growthPct = (((latest.total - prev.total) / prev.total) * 100).toFixed(1)

  return (
    <div className="space-y-6">
      {/* Page ref */}
      <div className="flex items-center justify-between">
        <p className="text-xs text-pdd-muted">截至2024年12月31日</p>
        <span className="text-xs text-pdd-muted">{employeeData.page}</span>
      </div>

      {/* Headcount overview */}
      <div className="bg-white rounded-xl border border-pdd-border p-5">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-semibold text-pdd-navy">员工总数</h3>
          <span className="text-xs text-pdd-muted">20-F, p.113</span>
        </div>
        <div className="grid grid-cols-3 gap-4 mb-5">
          {employeeData.headcount.map((h) => (
            <div key={h.year} className={`rounded-lg p-4 text-center ${h.year === 2024 ? 'bg-blue-50 border border-blue-200' : 'bg-slate-50'}`}>
              <div className="text-xs text-pdd-muted mb-1">{h.year}年</div>
              <div className="text-2xl font-bold text-pdd-navy">{h.total.toLocaleString()}</div>
            </div>
          ))}
        </div>
        <p className="text-xs text-pdd-muted">同比增长 <span className="text-pdd-accent font-semibold">+{growthPct}%</span>（2023→2024）</p>
      </div>

      {/* By function */}
      <div className="bg-white rounded-xl border border-pdd-border p-5">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-semibold text-pdd-navy">按职能分布（2024）</h3>
          <span className="text-xs text-pdd-muted">20-F, p.113</span>
        </div>
        <div className="space-y-3">
          {employeeData.byFunction.map((f) => {
            const pct = ((f.headcount / latest.total) * 100).toFixed(1)
            return (
              <div key={f.function}>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm text-pdd-navy">{f.function}</span>
                  <span className="text-sm text-pdd-navy font-medium">{f.headcount.toLocaleString()} <span className="text-xs text-pdd-muted">({pct}%)</span></span>
                </div>
                <div className="w-full bg-slate-100 rounded-full h-2">
                  <div className="bg-pdd-accent rounded-full h-2" style={{ width: `${pct}%` }} />
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* SBC expense table */}
      <div className="bg-white rounded-xl border border-pdd-border p-5">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-semibold text-pdd-navy">股权激励费用（SBC）</h3>
          <span className="text-xs text-pdd-muted">20-F, p.F-33</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-pdd-border">
                <th className="text-left py-2 pr-4 text-pdd-muted font-medium">项目</th>
                {employeeData.sbcExpense.map((s) => (
                  <th key={s.year} className="text-right py-2 px-2 text-pdd-muted font-medium">{s.year}(亿)</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {sbcCategoryLabels.map((cat) => (
                <tr key={cat.key} className="border-b border-pdd-border/50">
                  <td className="py-2.5 pr-4 text-pdd-navy">{cat.label}</td>
                  {employeeData.sbcExpense.map((s) => (
                    <td key={s.year} className="text-right py-2.5 px-2 text-pdd-navy">{toYi(s[cat.key])}</td>
                  ))}
                </tr>
              ))}
              <tr className="bg-slate-50 font-semibold">
                <td className="py-2.5 pr-4 text-pdd-navy">合计</td>
                {employeeData.sbcExpense.map((s) => (
                  <td key={s.year} className="text-right py-2.5 px-2 text-pdd-navy">{toYi(s.total)}</td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Plans & outstanding awards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {employeeData.plans.map((plan) => (
          <div key={plan.name} className="bg-white rounded-xl border border-pdd-border p-5">
            <div className="flex items-center justify-between mb-3">
              <h4 className="text-sm font-semibold text-pdd-navy">{plan.name}</h4>
              <span className="text-xs text-pdd-muted">20-F, pp.F-31~F-32</span>
            </div>
            <div className="space-y-2 text-xs">
              <div className="flex justify-between"><span className="text-pdd-muted">类型</span><span className="text-pdd-navy">{plan.type}</span></div>
              <div className="flex justify-between"><span className="text-pdd-muted">最大股数</span><span className="text-pdd-navy">{plan.maxShares.toLocaleString()}</span></div>
              {'annualIncrease' in plan && plan.annualIncrease && (
                <div className="flex justify-between"><span className="text-pdd-muted">年增额度</span><span className="text-pdd-red font-bold">{plan.annualIncrease}</span></div>
              )}
              <div className="flex justify-between"><span className="text-pdd-muted">归属期</span><span className="text-pdd-navy text-right max-w-[60%]">{plan.vesting}</span></div>
              <div className="flex justify-between"><span className="text-pdd-muted">行权价</span><span className="text-pdd-navy">{plan.exercisePrice}</span></div>
            </div>
          </div>
        ))}
      </div>

      {/* Outstanding awards summary */}
      <div className="bg-white rounded-xl border border-pdd-border p-5">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-semibold text-pdd-navy">未行权/未归属奖励（截至2024年末）</h3>
          <span className="text-xs text-pdd-muted">20-F, pp.F-32~F-33</span>
        </div>
        <div className="grid grid-cols-2 gap-5">
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <div className="text-xs text-pdd-muted mb-1">期权（Options）</div>
            <div className="text-lg font-bold text-pdd-navy">{(employeeData.outstandingAwards.options.outstanding / 1_000_000).toFixed(1)}M</div>
            <div className="text-xs text-pdd-muted mt-1">可行权 {(employeeData.outstandingAwards.options.exercisable / 1_000_000).toFixed(1)}M</div>
            <div className="text-xs text-pdd-muted">内在价值 US${(employeeData.outstandingAwards.options.aggregateIntrinsicValue / 1_000).toFixed(1)}M</div>
            <div className="text-xs text-pdd-muted">每股内在价值 US${(employeeData.outstandingAwards.options.aggregateIntrinsicValue * 1_000 / employeeData.outstandingAwards.options.outstanding).toFixed(2)} <span className="text-pdd-muted/60">≈ 2024年末ADS价格/4</span></div>
          </div>
          <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-4">
            <div className="text-xs text-pdd-muted mb-1">限制性股票单位（RSU）</div>
            <div className="text-lg font-bold text-pdd-navy">{(employeeData.outstandingAwards.rsus.outstanding / 1_000_000).toFixed(1)}M</div>
            <div className="text-xs text-pdd-muted mt-1">加权平均公允价值 US${employeeData.outstandingAwards.rsus.weightedAvgFairValue}</div>
          </div>
        </div>
        <div className="mt-4 bg-amber-50 border border-amber-200 rounded-lg p-3">
          <p className="text-xs text-amber-900">
            <span className="font-semibold">未确认SBC费用：</span>
            RMB {toYi(employeeData.outstandingAwards.unrecognizedSbc.total)}亿
            （US${(employeeData.outstandingAwards.unrecognizedSbc.totalUsd / 100_000).toFixed(1)}亿）
          </p>
          <p className="text-xs text-amber-800 mt-1">
            = 期权 RMB {toYi(employeeData.outstandingAwards.unrecognizedSbc.options)}亿
            <span className="text-amber-600">（加权确认期 {employeeData.outstandingAwards.unrecognizedSbc.weightedAvgPeriodOptions}年，20-F p.F-32）</span>
            {' '}+ RSU RMB {toYi(employeeData.outstandingAwards.unrecognizedSbc.rsus)}亿
            <span className="text-amber-600">（加权确认期 {employeeData.outstandingAwards.unrecognizedSbc.weightedAvgPeriodRsus}年，20-F p.F-33）</span>
          </p>
        </div>
      </div>
    </div>
  )
}

function PartnershipTab() {
  return (
    <div className="bg-white rounded-xl border border-pdd-border p-5">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-sm font-semibold text-pdd-navy">PDD Partnership 合伙人制度</h3>
        <span className="text-xs text-pdd-muted">{pddPartnership.page}</span>
      </div>
      <p className="text-sm text-pdd-muted mb-4">{pddPartnership.description}</p>
      <ul className="space-y-2.5">
        {pddPartnership.keyPoints.map((point, i) => (
          <li key={i} className="flex items-start gap-2">
            <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-pdd-accent shrink-0" />
            <span className="text-sm text-pdd-navy leading-relaxed">{point}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

function fmtK(v: number) {
  // 千元RMB → 亿RMB
  if (Math.abs(v) >= 100_000) return (v / 100_000).toFixed(1) + '亿'
  // 千元RMB → 万RMB
  if (Math.abs(v) >= 10) return (v / 100).toFixed(0) + '万'
  return v.toLocaleString() + '千'
}

function RelatedPartyTab() {
  const rpt = relatedPartyTransactions
  return (
    <div className="space-y-6">
      {/* 关联方 */}
      <div className="bg-white rounded-xl border border-pdd-border p-5">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-semibold text-pdd-navy">关联方</h3>
          <span className="text-xs text-pdd-muted">{rpt.page}</span>
        </div>
        <div className="space-y-3">
          {rpt.parties.map((p) => (
            <div key={p.name} className="flex items-start gap-3">
              <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-pdd-accent shrink-0" />
              <div>
                <p className="text-sm font-medium text-pdd-navy">{p.name}</p>
                <p className="text-xs text-pdd-muted">{p.relationship} · {p.nature}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 向关联方采购的服务 */}
      <div className="bg-white rounded-xl border border-pdd-border p-5">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-semibold text-pdd-navy">向关联方采购的服务</h3>
          <span className="text-xs text-pdd-muted">20-F, p.F-36</span>
        </div>
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-pdd-border">
              <th className="text-left py-2 text-pdd-muted font-medium">关联方</th>
              <th className="text-right py-2 text-pdd-muted font-medium">2022</th>
              <th className="text-right py-2 text-pdd-muted font-medium">2023</th>
              <th className="text-right py-2 text-pdd-muted font-medium">2024</th>
            </tr>
          </thead>
          <tbody>
            {rpt.servicesReceived.map((row) => (
              <tr key={row.party} className="border-b border-pdd-border/50">
                <td className="py-2 text-pdd-navy">{row.party}</td>
                <td className="py-2 text-right text-pdd-navy">{fmtK(row.y2022)}</td>
                <td className="py-2 text-right text-pdd-navy">{fmtK(row.y2023)}</td>
                <td className="py-2 text-right text-pdd-navy">{fmtK(row.y2024)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* 向关联方提供的服务 */}
      <div className="bg-white rounded-xl border border-pdd-border p-5">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-semibold text-pdd-navy">向关联方提供的服务</h3>
          <span className="text-xs text-pdd-muted">20-F, p.F-36</span>
        </div>
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-pdd-border">
              <th className="text-left py-2 text-pdd-muted font-medium">关联方</th>
              <th className="text-right py-2 text-pdd-muted font-medium">2022</th>
              <th className="text-right py-2 text-pdd-muted font-medium">2023</th>
              <th className="text-right py-2 text-pdd-muted font-medium">2024</th>
            </tr>
          </thead>
          <tbody>
            {rpt.servicesProvided.map((row) => (
              <tr key={row.party} className="border-b border-pdd-border/50">
                <td className="py-2 text-pdd-navy">{row.party}</td>
                <td className="py-2 text-right text-pdd-navy">{fmtK(row.y2022)}</td>
                <td className="py-2 text-right text-pdd-navy">{fmtK(row.y2023)}</td>
                <td className="py-2 text-right text-pdd-navy">{row.y2024 === 0 ? '—' : fmtK(row.y2024)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* 年末应收关联方 */}
      <div className="bg-white rounded-xl border border-pdd-border p-5">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-semibold text-pdd-navy">年末应收关联方余额</h3>
          <span className="text-xs text-pdd-muted">20-F, p.F-36</span>
        </div>
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-pdd-border">
              <th className="text-left py-2 text-pdd-muted font-medium">关联方</th>
              <th className="text-right py-2 text-pdd-muted font-medium">2023</th>
              <th className="text-right py-2 text-pdd-muted font-medium">2024</th>
              <th className="text-left py-2 text-pdd-muted font-medium pl-4">备注</th>
            </tr>
          </thead>
          <tbody>
            {rpt.dueFrom.map((row) => (
              <tr key={row.party} className="border-b border-pdd-border/50">
                <td className="py-2 text-pdd-navy">{row.party}</td>
                <td className="py-2 text-right text-pdd-navy">{fmtK(row.y2023)}</td>
                <td className="py-2 text-right text-pdd-navy">{fmtK(row.y2024)}</td>
                <td className="py-2 text-left text-xs text-pdd-muted pl-4">{row.note}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* 年末应付关联方 */}
      <div className="bg-white rounded-xl border border-pdd-border p-5">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-semibold text-pdd-navy">年末应付关联方余额</h3>
          <span className="text-xs text-pdd-muted">20-F, p.F-36</span>
        </div>
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-pdd-border">
              <th className="text-left py-2 text-pdd-muted font-medium">关联方</th>
              <th className="text-right py-2 text-pdd-muted font-medium">2023</th>
              <th className="text-right py-2 text-pdd-muted font-medium">2024</th>
            </tr>
          </thead>
          <tbody>
            {rpt.dueTo.map((row) => (
              <tr key={row.party} className="border-b border-pdd-border/50">
                <td className="py-2 text-pdd-navy">{row.party}</td>
                <td className="py-2 text-right text-pdd-navy">{fmtK(row.y2023)}</td>
                <td className="py-2 text-right text-pdd-navy">{fmtK(row.y2024)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default function ShareholdersPage() {
  const [activeTab, setActiveTab] = useState<Tab>('股权结构')

  return (
    <div className="p-8">
      {/* 页眉 */}
      <div className="flex items-center gap-3 mb-6">
        <Landmark className="w-6 h-6 text-pdd-accent" />
        <h1 className="text-2xl font-bold text-pdd-navy">股东与管理层</h1>
      </div>

      {/* Tab导航 */}
      <div className="flex gap-1 mb-6 bg-slate-100 rounded-lg p-1 w-fit">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 text-sm rounded-md transition-colors ${
              activeTab === tab
                ? 'bg-white text-pdd-navy font-semibold shadow-sm'
                : 'text-pdd-muted hover:text-pdd-navy'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Tab内容 */}
      {activeTab === '股权结构' && <ShareStructureTab />}
      {activeTab === '管理层' && <ManagementTab />}
      {activeTab === 'PDD Partnership' && <PartnershipTab />}
      {activeTab === '员工与激励' && <EmployeeTab />}
      {activeTab === '关联方交易' && <RelatedPartyTab />}
    </div>
  )
}
