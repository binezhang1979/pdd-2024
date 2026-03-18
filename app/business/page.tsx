'use client'

import { useState } from 'react'
import { Building2, ChevronRight } from 'lucide-react'
import { pinduoduoPlatform, temuPlatform, duoduoGrocery, platformOperations } from '@/data/pdd2024'

const tabs = ['拼多多', 'Temu', '多多买菜', '平台运营'] as const
type Tab = typeof tabs[number]

const vieRevenue = [
  { year: '2022', value: '56.2%' },
  { year: '2023', value: '45.7%' },
  { year: '2024', value: '22.5%' },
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

          {/* VIE 收入占比 */}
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
                    <div className="text-lg font-bold text-pdd-navy">{item.value}</div>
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
        <div className="space-y-5">
          {platformOperations.sections.map((s) => (
            <div key={s.title} className="bg-white rounded-xl border border-pdd-border p-5">
              <div className="flex items-center justify-between mb-2">
                <div>
                  <h3 className="text-sm font-semibold text-pdd-navy">{s.title}</h3>
                  <p className="text-xs text-pdd-muted">{s.titleEn}</p>
                </div>
                <span className="text-xs text-pdd-muted">20-F, {s.page}</span>
              </div>
              <p className="text-sm text-pdd-muted leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
