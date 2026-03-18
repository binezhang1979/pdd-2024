'use client'

import { useState } from 'react'
import { Network, ChevronDown, FileText, AlertTriangle, ArrowDown, Banknote } from 'lucide-react'
import { vieStructure, taxStructure } from '@/data/pdd2024'

const typeStyles: Record<string, { bg: string; border: string; label: string }> = {
  holding: { bg: 'bg-indigo-50', border: 'border-indigo-300', label: '上市主体' },
  subsidiary: { bg: 'bg-blue-50', border: 'border-blue-300', label: '全资子公司' },
  wfoe: { bg: 'bg-emerald-50', border: 'border-emerald-300', label: 'WFOE' },
  vie: { bg: 'bg-red-50', border: 'border-red-300', label: 'VIE' },
  'vie-sub': { bg: 'bg-orange-50', border: 'border-orange-300', label: 'VIE 子公司' },
}

const purposeColors: Record<string, string> = {
  '控制权': 'bg-red-100 text-red-700',
  '经济利益': 'bg-blue-100 text-blue-700',
  '购买期权': 'bg-emerald-100 text-emerald-700',
}

const toYi = (v: number) => (v / 100_000).toFixed(1)

function EBox({ id, className }: { id: string; className?: string }) {
  const entity = vieStructure.rows.find((r) => r.id === id)!
  const style = typeStyles[entity.type] || typeStyles.subsidiary
  const isDashed = 'connectionType' in entity && entity.connectionType === 'dashed'
  return (
    <div className={`${style.bg} border ${isDashed ? 'border-dashed border-2' : ''} ${style.border} rounded-lg px-2.5 py-2 text-center max-w-[170px] mx-auto w-full ${className || ''}`}>
      <div className="text-xs font-semibold text-pdd-navy leading-snug">{entity.name}</div>
      <div className="text-[11px] text-pdd-muted mt-0.5">{entity.jurisdiction}</div>
      {'note' in entity && entity.note && <div className="text-[11px] text-pdd-muted/70 mt-0.5">{entity.note}</div>}
    </div>
  )
}

function VLine({ h = 'h-5', dashed, className }: { h?: string; dashed?: boolean; className?: string }) {
  return (
    <div className={`flex justify-center ${className || ''}`}>
      <div className={`w-px ${h} ${dashed ? 'border-l-2 border-dashed border-red-400' : 'bg-slate-400'}`} />
    </div>
  )
}

function ArrowHead({ dashed }: { dashed?: boolean }) {
  const color = dashed ? 'border-t-red-400' : 'border-t-slate-400'
  return (
    <div className="flex justify-center">
      <div className={`w-0 h-0 border-l-[4px] border-r-[4px] border-t-[5px] border-l-transparent border-r-transparent ${color}`} />
    </div>
  )
}

function Label({ text, className }: { text: string; className?: string }) {
  return <div className={`text-[9px] text-pdd-muted text-center ${className || ''}`}>{text}</div>
}

function HBar({ className }: { className?: string }) {
  return <div className={`h-px bg-slate-400 ${className || 'w-full'}`} />
}

export default function StructurePage() {
  const [contractOpen, setContractOpen] = useState(false)

  return (
    <div className="p-8">
      {/* Header */}
      <div className="flex items-center gap-3 mb-2">
        <Network className="w-6 h-6 text-pdd-accent" />
        <h1 className="text-2xl font-bold text-pdd-navy">公司架构</h1>
      </div>
      <p className="text-sm text-pdd-muted mb-8">
        PDD Holdings 通过 VIE 架构控制中国境内经营实体
        <span className="text-xs text-pdd-muted/60 ml-1">{vieStructure.page}</span>
      </p>

      {/* VIE Structure Diagram - 严格按照 20-F p.90 */}
      <div className="bg-white rounded-xl border border-pdd-border p-5 mb-6 overflow-x-auto">
        <div className="flex items-center justify-between mb-1">
          <h2 className="text-sm font-semibold text-pdd-navy">实体架构</h2>
          <span className="text-xs text-pdd-muted">20-F, p.90</span>
        </div>
        <p className="text-xs text-pdd-muted mb-5">
          实线箭头 = 股权持有（Equity interest）｜虚线箭头 = 合同安排（Contractual arrangements）
        </p>

        {/* 5列网格：col1=HK Walnut链, col2=Radiance链, col3/col4/col5=空/Temu链 */}
        <div className="min-w-[820px]" style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '0 12px' }}>

          {/* === Row 0: PDD Holdings (居中跨5列) === */}
          <div style={{ gridColumn: '1 / 6' }} className="flex justify-center">
            <EBox id="pdd" className="!max-w-[200px]" />
          </div>

          {/* 三条竖线 + 标签 → Row 1 */}
          <div style={{ gridColumn: '1 / 6' }} className="relative h-8">
            {/* 中心竖线下来 */}
            <div className="absolute left-1/2 top-0 w-px h-3 bg-slate-400" />
            {/* 横线连接三个点 */}
            <div className="absolute top-3 bg-slate-400 h-px" style={{ left: '10%', right: '10%' }} />
            {/* 左竖线 + 标签 */}
            <div className="absolute top-3 w-px h-5 bg-slate-400" style={{ left: '10%' }} />
            <div className="absolute top-3 text-[9px] text-pdd-muted" style={{ left: '10%', transform: 'translate(-50%, -12px)' }}>100%</div>
            {/* 中竖线 + 标签 */}
            <div className="absolute top-3 left-1/2 w-px h-5 bg-slate-400" />
            <div className="absolute top-3 left-1/2 text-[9px] text-pdd-muted" style={{ transform: 'translate(-50%, -12px)' }}>100%(2)</div>
            {/* 右竖线 + 标签 */}
            <div className="absolute top-3 w-px h-5 bg-slate-400" style={{ right: '10%' }} />
            <div className="absolute top-3 text-[9px] text-pdd-muted" style={{ right: '10%', transform: 'translate(50%, -12px)' }}>100%(2)</div>
            {/* 三个箭头 */}
            <div className="absolute bottom-0 flex justify-center" style={{ left: '10%', transform: 'translateX(-50%)' }}><ArrowHead /></div>
            <div className="absolute bottom-0 left-1/2 flex justify-center" style={{ transform: 'translateX(-50%)' }}><ArrowHead /></div>
            <div className="absolute bottom-0 flex justify-center" style={{ right: '10%', transform: 'translateX(50%)' }}><ArrowHead /></div>
          </div>

          {/* === Row 1: 三家直接子公司 (cols 1, 3, 5 对齐三个箭头) === */}
          <EBox id="hk-walnut" />
          <div />
          <EBox id="radiance-sea" />
          <div />
          <EBox id="elementary" />

          {/* Row 1→Row 2 箭头 + Row 2实体 + Row 2→Row 3连线 合并为一个跨行区域 */}
          {/* 用 subgrid 风格：每列独立处理，确保 col1 竖线贯穿 */}

          {/* col1: HK Walnut 竖线一路贯穿到横线 */}
          <div className="flex flex-col items-center">
            <div className="w-px flex-1 bg-slate-400 min-h-[100px]" />
          </div>
          {/* col2: 空 */}
          <div />
          {/* col3: Radiance Sea → Shanghai Yucan（箭头+框） */}
          <div className="flex flex-col items-center gap-0">
            <VLine />
            <Label text="100%" />
            <ArrowHead />
            <div className="mt-1"><EBox id="shanghai-yucan" /></div>
          </div>
          {/* col4: 空 */}
          <div />
          {/* col5: Elementary → Whaleco IE（箭头+框） */}
          <div className="flex flex-col items-center gap-0">
            <VLine />
            <Label text="100%" />
            <ArrowHead />
            <div className="mt-1"><EBox id="whaleco-ie" /></div>
          </div>

          {/* 横线行：col1~col3 横线 + col5 竖线继续 */}
          <div style={{ gridColumn: '1 / 4' }} className="flex items-center">
            <HBar />
          </div>
          <div />
          <VLine h="h-1" />

          {/* 三条下行线到3个WFOE + 右侧Whaleco US */}
          <div>
            <VLine h="h-3" />
            <Label text="100%" />
            <ArrowHead />
          </div>
          <div>
            <VLine h="h-3" />
            <Label text="100%" />
            <ArrowHead />
          </div>
          <div>
            <VLine h="h-3" />
            <Label text="100%" />
            <ArrowHead />
          </div>
          <div />
          <div>
            <Label text="100%" />
            <ArrowHead />
          </div>

          {/* === Row 3: 3个WFOE + Whaleco US === */}
          <EBox id="hangzhou-weimi" />
          <EBox id="walnut-shanghai" />
          <EBox id="xinzhijiang" />
          <div />
          <EBox id="whaleco-us" />

          {/* Row 3→4: VIE 虚线连接（仅col1，参照PDF原图） */}
          <div>
            <VLine h="h-3" dashed />
            <Label text="协议控制" className="!text-red-500" />
            <VLine h="h-3" dashed />
            <ArrowHead dashed />
          </div>
          <div />
          <div />
          <div />
          <div />

          {/* === Row 4: VIE === */}
          <EBox id="hangzhou-aimi" />
          <div />
          <div />
          <div />
          <div />

          {/* Row 4→5 */}
          <div>
            <VLine h="h-4" />
            <Label text="100%" />
            <ArrowHead />
          </div>
          <div />
          <div />
          <div />
          <div />

          {/* === Row 5: VIE 子公司 === */}
          <EBox id="shanghai-xunmeng" />
          <div />
          <div />
          <div />
          <div />
        </div>

        {/* Footnotes */}
        <div className="mt-5 pt-4 border-t border-pdd-border space-y-1">
          {vieStructure.footnotes.map((fn, i) => (
            <p key={i} className="text-xs text-pdd-muted leading-relaxed">{fn}</p>
          ))}
        </div>

        {/* Legend */}
        <div className="flex flex-wrap gap-3 mt-4 pt-3 border-t border-pdd-border">
          {Object.entries(typeStyles).map(([key, style]) => (
            <div
              key={key}
              className="flex items-center gap-1.5"
              title={key === 'wfoe' ? 'Wholly Foreign-Owned Enterprise（外商独资企业）' : key === 'vie' ? 'Variable Interest Entity（可变利益实体）— 通过合同安排而非股权控制的实体' : undefined}
            >
              <div className={`w-3 h-3 rounded ${style.bg} border ${style.border}`} />
              <span className={`text-xs text-pdd-muted ${key === 'wfoe' || key === 'vie' ? 'underline decoration-dotted cursor-help' : ''}`}>{style.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* VIE Contracts Accordion */}
      <div className="bg-white rounded-xl border border-pdd-border overflow-hidden mb-6">
        <button
          onClick={() => setContractOpen(!contractOpen)}
          className="w-full flex items-center justify-between p-5 text-left cursor-pointer hover:bg-slate-50/50 transition-colors"
        >
          <div className="flex items-center gap-2">
            <FileText className="w-4 h-4 text-pdd-accent" />
            <h2 className="text-sm font-semibold text-pdd-navy">VIE 合同安排详情</h2>
            <span className="text-xs text-pdd-muted">（{vieStructure.contracts.length}份协议）</span>
            <span className="text-xs text-pdd-muted">20-F, pp.91-92</span>
          </div>
          <ChevronDown className={`w-4 h-4 text-pdd-muted transition-transform ${contractOpen ? 'rotate-180' : ''}`} />
        </button>
        {contractOpen && (
          <div className="px-5 pb-5 pt-0 space-y-4">
            {vieStructure.contracts.map((c, i) => (
              <div key={i} className="border border-pdd-border rounded-lg p-4">
                <div className="flex items-start justify-between gap-2 mb-2">
                  <div>
                    <h4 className="text-sm font-semibold text-pdd-navy">{c.name}</h4>
                    <p className="text-xs text-pdd-muted">{c.nameEn}</p>
                  </div>
                  <span className={`text-xs px-1.5 py-0.5 rounded font-medium whitespace-nowrap ${purposeColors[c.purpose] || 'bg-slate-100 text-slate-600'}`}>
                    {c.purpose}
                  </span>
                </div>
                <div className="flex gap-4 text-xs text-pdd-muted mb-2">
                  <span>签署：{c.date}</span>
                  <span>各方：{c.parties}</span>
                </div>
                <p className="text-xs text-pdd-navy leading-relaxed">{c.desc}</p>
              </div>
            ))}

            {/* Legal opinion */}
            <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
              <div className="flex items-center gap-2 mb-2">
                <AlertTriangle className="w-3.5 h-3.5 text-amber-600" />
                <h4 className="text-xs font-semibold text-amber-800">法律意见（{vieStructure.legalOpinion.firm}）<span className="font-normal text-amber-600 ml-1">20-F, p.92</span></h4>
              </div>
              <p className="text-xs text-amber-900">{vieStructure.legalOpinion.conclusion}</p>
              <p className="text-xs text-amber-700 mt-1">风险提示：{vieStructure.legalOpinion.caveat}</p>
            </div>
          </div>
        )}
      </div>

      {/* Tax Structure */}
      <div className="flex items-center gap-3 mb-2 mt-10">
        <Banknote className="w-5 h-5 text-pdd-accent" />
        <h2 className="text-lg font-bold text-pdd-navy">税务与现金回流路径</h2>
      </div>
      <p className="text-sm text-pdd-muted mb-6">
        开曼 → 香港 → 中国大陆的税率与资金流动限制
        <span className="text-xs text-pdd-muted/60 ml-1">{taxStructure.page}</span>
      </p>

      {/* Tax rates by jurisdiction */}
      <h3 className="text-sm font-semibold text-pdd-navy mb-3 flex items-center justify-between">
        <span>各地税率</span>
        <span className="text-xs text-pdd-muted font-normal">20-F, pp.95-96, F-34</span>
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        {taxStructure.jurisdictions.map((j) => (
          <div key={j.name} className="bg-white rounded-xl border border-pdd-border p-5">
            <div className="text-xs text-pdd-muted mb-1">{j.name}</div>
            <div className="text-2xl font-bold text-pdd-navy mb-1">{j.taxRate}</div>
            <div className="text-xs text-pdd-muted">{j.entity}</div>
            <p className="text-xs text-pdd-navy mt-2 leading-relaxed">{j.note}</p>
          </div>
        ))}
      </div>

      {/* Withholding tax */}
      <div className="bg-white rounded-xl border border-pdd-border p-5 mb-6">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-sm font-semibold text-pdd-navy">分红预扣税</h3>
          <span className="text-xs text-pdd-muted">20-F, p.96</span>
        </div>
        <div className="grid grid-cols-2 gap-4 mb-3">
          <div className="bg-red-50 border border-red-200 rounded-lg p-3 text-center">
            <div className="text-xs text-pdd-muted">标准税率</div>
            <div className="text-xl font-bold text-red-600">{taxStructure.withholdingTax.standard}</div>
          </div>
          <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-3 text-center">
            <div className="text-xs text-pdd-muted">内地-香港税收安排</div>
            <div className="text-xl font-bold text-emerald-600">{taxStructure.withholdingTax.hkTreaty}</div>
          </div>
        </div>
        <p className="text-xs text-pdd-muted leading-relaxed">{taxStructure.withholdingTax.note}</p>
      </div>

      {/* Preferential tax rates */}
      <div className="bg-white rounded-xl border border-pdd-border p-5 mb-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-semibold text-pdd-navy">优惠税率实体</h3>
          <span className="text-xs text-pdd-muted">20-F, p.F-34</span>
        </div>
        <div className="space-y-3">
          {taxStructure.preferentialRates.map((p, i) => (
            <div key={i} className="flex items-center justify-between bg-emerald-50 rounded-lg px-4 py-3">
              <div>
                <div className="text-sm font-medium text-pdd-navy">{p.entity}</div>
                <div className="text-xs text-pdd-muted">{p.reason}</div>
              </div>
              <div className="text-right">
                <div className="text-lg font-bold text-emerald-600">{p.rate}</div>
                <div className="text-xs text-pdd-muted">{p.period}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Effective tax rate */}
      <div className="bg-white rounded-xl border border-pdd-border p-5 mb-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-semibold text-pdd-navy">有效税率与利润分布</h3>
          <span className="text-xs text-pdd-muted">20-F, pp.F-34~F-35</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-pdd-border">
                <th className="text-left py-2 pr-4 text-pdd-muted font-medium">年份</th>
                <th className="text-right py-2 px-2 text-pdd-muted font-medium">法定税率</th>
                <th className="text-right py-2 px-2 text-pdd-muted font-medium">有效税率</th>
                <th className="text-right py-2 px-2 text-pdd-muted font-medium">中国利润(亿)</th>
                <th className="text-right py-2 px-2 text-pdd-muted font-medium">境外利润(亿)</th>
                <th className="text-right py-2 px-2 text-pdd-muted font-medium">所得税(亿)</th>
              </tr>
            </thead>
            <tbody>
              {taxStructure.effectiveTaxRate.map((row, i) => {
                const profit = taxStructure.profitByGeo[i]
                const tax = taxStructure.incomeTax[i]
                return (
                  <tr key={row.year} className="border-b border-pdd-border/50">
                    <td className="py-2.5 pr-4 text-pdd-navy font-medium">{row.year}</td>
                    <td className="text-right py-2.5 px-2 text-pdd-muted">{row.statutory}%</td>
                    <td className="text-right py-2.5 px-2 text-pdd-accent font-semibold">{row.effective}%</td>
                    <td className="text-right py-2.5 px-2 text-pdd-navy">{toYi(profit.prc)}</td>
                    <td className={`text-right py-2.5 px-2 ${profit.nonPrc < 0 ? 'text-pdd-red' : 'text-pdd-green'}`}>
                      {toYi(profit.nonPrc)}
                    </td>
                    <td className="text-right py-2.5 px-2 text-pdd-navy">{toYi(tax.total)}</td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Cash restrictions */}
      <div className="bg-amber-50 rounded-xl border border-amber-200 p-5 mb-6">
        <div className="flex items-center gap-2 mb-3">
          <AlertTriangle className="w-4 h-4 text-amber-600" />
          <h3 className="text-sm font-semibold text-amber-800">资金出境限制</h3>
          <span className="text-xs text-amber-600 font-normal ml-auto">20-F, pp.54, 85, F-37</span>
        </div>
        <ul className="space-y-2">
          {taxStructure.cashRestrictions.map((r, i) => (
            <li key={i} className="flex items-start gap-2">
              <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-amber-400 shrink-0" />
              <span className="text-xs text-amber-900 leading-relaxed">{r}</span>
            </li>
          ))}
        </ul>
        <div className="mt-3 pt-3 border-t border-amber-200">
          <p className="text-xs text-amber-800">
            <span className="font-semibold">未分配利润：</span>
            截至2024年末，境外子公司未分配利润合计 RMB {toYi(taxStructure.undistributedEarnings.amount)}亿
            （US${(taxStructure.undistributedEarnings.amountUsd / 100_000).toFixed(1)}亿）。
            集团计划将大部分未分配利润无限期再投资于业务。
            <span className="text-amber-600">（20-F, p.F-35）</span>
          </p>
        </div>
      </div>
    </div>
  )
}
