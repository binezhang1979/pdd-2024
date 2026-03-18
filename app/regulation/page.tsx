'use client'

import { useState } from 'react'
import { Scale, ShoppingCart, Shield, Lock, Globe, Building, ExternalLink, ChevronDown } from 'lucide-react'
import { regulatoryEnvironment, regulatoryEvents } from '@/data/pdd2024'

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  ShoppingCart,
  Scale,
  Shield,
  Lock,
  Globe,
  Building,
}

const borderColors = [
  'border-l-orange-500',
  'border-l-red-500',
  'border-l-blue-500',
  'border-l-purple-500',
  'border-l-emerald-500',
  'border-l-amber-500',
  'border-l-cyan-500',
  'border-l-rose-500',
]

const eventBadgeColors: Record<string, string> = {
  '电子商务与消费者保护': 'bg-orange-100 text-orange-700',
  '反垄断与竞争': 'bg-red-100 text-red-700',
  '数据安全与网络安全': 'bg-blue-100 text-blue-700',
  'Temu海外监管': 'bg-purple-100 text-purple-700',
  'HFCAA / 审计监管': 'bg-emerald-100 text-emerald-700',
  '税务': 'bg-amber-100 text-amber-700',
}

function RegCard({ reg, index, open, onToggle }: { reg: (typeof regulatoryEnvironment)[number]; index: number; open: boolean; onToggle: () => void }) {
  const Icon = iconMap[reg.icon] || Scale

  return (
    <div className={`bg-white rounded-xl border border-pdd-border border-l-4 ${borderColors[index % borderColors.length]} overflow-hidden`}>
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between p-5 text-left cursor-pointer hover:bg-slate-50/50 transition-colors"
      >
        <div className="flex items-center gap-2">
          <Icon className="w-4 h-4 text-pdd-accent" />
          <h3 className="text-sm font-semibold text-pdd-navy">{reg.category}</h3>
          <span className="text-xs text-pdd-muted ml-1">({reg.items.length}条)</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs text-pdd-muted">20-F, {reg.page}</span>
          <ChevronDown className={`w-4 h-4 text-pdd-muted transition-transform ${open ? 'rotate-180' : ''}`} />
        </div>
      </button>
      {open && (
        <div className="px-5 pb-5 pt-0">
          <ul className="space-y-2">
            {reg.items.map((item, j) => (
              <li key={j} className="flex items-start gap-2">
                <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-pdd-muted shrink-0" />
                <span className="text-xs text-pdd-navy leading-relaxed">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}

export default function RegulationPage() {
  const [openSet, setOpenSet] = useState<Set<number>>(new Set())
  const allOpen = openSet.size === regulatoryEnvironment.length

  const [eventOpenSet, setEventOpenSet] = useState<Set<number>>(new Set())
  const allEventsOpen = eventOpenSet.size === regulatoryEvents.length

  function toggleAll() {
    if (allOpen) {
      setOpenSet(new Set())
    } else {
      setOpenSet(new Set(regulatoryEnvironment.map((_, i) => i)))
    }
  }

  function toggleOne(index: number) {
    setOpenSet((prev) => {
      const next = new Set(prev)
      if (next.has(index)) next.delete(index)
      else next.add(index)
      return next
    })
  }

  function toggleAllEvents() {
    if (allEventsOpen) {
      setEventOpenSet(new Set())
    } else {
      setEventOpenSet(new Set(regulatoryEvents.map((_, i) => i)))
    }
  }

  function toggleOneEvent(index: number) {
    setEventOpenSet((prev) => {
      const next = new Set(prev)
      if (next.has(index)) next.delete(index)
      else next.add(index)
      return next
    })
  }

  return (
    <div className="p-8">
      {/* 页眉 */}
      <div className="flex items-center gap-3 mb-2">
        <Scale className="w-6 h-6 text-pdd-accent" />
        <h1 className="text-2xl font-bold text-pdd-navy">监管环境</h1>
      </div>
      <div className="flex items-center justify-between mb-8">
        <p className="text-sm text-pdd-muted">
          PDD Holdings 在中国及全球的运营受到多项法规监管
          <span className="text-xs text-pdd-muted/60 ml-1">20-F, pp.72-87</span>
        </p>
        <button
          onClick={toggleAll}
          className="text-xs text-pdd-accent hover:underline whitespace-nowrap ml-4"
        >
          {allOpen ? '全部收起' : '全部展开'}
        </button>
      </div>

      {/* 监管领域手风琴 */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-10">
        {regulatoryEnvironment.map((reg, i) => (
          <RegCard key={reg.category} reg={reg} index={i} open={openSet.has(i)} onToggle={() => toggleOne(i)} />
        ))}
      </div>

      {/* 相关执法事件 */}
      <div className="flex items-center gap-3 mb-2">
        <Shield className="w-5 h-5 text-pdd-accent" />
        <h2 className="text-lg font-bold text-pdd-navy">PDD 相关监管执法事件</h2>
      </div>
      <div className="flex items-center justify-between mb-6">
        <p className="text-sm text-pdd-muted">以下为公开报道中与PDD/Temu相关的监管处罚、调查及合规事件</p>
        <button
          onClick={toggleAllEvents}
          className="text-xs text-pdd-accent hover:underline whitespace-nowrap ml-4"
        >
          {allEventsOpen ? '全部收起' : '全部展开'}
        </button>
      </div>

      <div className="space-y-4">
        {regulatoryEvents.map((group, i) => (
          <div key={group.category} className={`bg-white rounded-xl border border-pdd-border border-l-4 ${borderColors[i % borderColors.length]} overflow-hidden`}>
            <button
              onClick={() => toggleOneEvent(i)}
              className="w-full flex items-center justify-between p-5 text-left cursor-pointer hover:bg-slate-50/50 transition-colors"
            >
              <div className="flex items-center gap-2">
                <span className={`inline-block text-xs px-1.5 py-0.5 rounded font-medium ${eventBadgeColors[group.category] || 'bg-slate-100 text-slate-600'}`}>
                  {group.category}
                </span>
                <span className="text-xs text-pdd-muted">({group.events.length}件)</span>
              </div>
              <ChevronDown className={`w-4 h-4 text-pdd-muted transition-transform ${eventOpenSet.has(i) ? 'rotate-180' : ''}`} />
            </button>
            {eventOpenSet.has(i) && (
              <div className="px-5 pb-5 pt-0 space-y-4">
                {group.events.map((evt, j) => (
                  <div key={j} className="flex items-start gap-3">
                    <span className="text-xs font-mono text-pdd-muted whitespace-nowrap min-w-[62px] pt-0.5">{evt.date}</span>
                    <div className="flex-1">
                      <div>
                        <span className={`inline-block text-xs px-1.5 py-0.5 rounded font-medium mb-1 ${eventBadgeColors[group.category] || 'bg-slate-100 text-slate-600'}`}>
                          {evt.title}
                        </span>
                        <p className="text-xs text-pdd-navy leading-relaxed">{evt.description}</p>
                      </div>
                      <div className="flex items-center gap-3 mt-1.5">
                        {evt.sources.map((src, k) => (
                          <a
                            key={k}
                            href={src.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-xs text-pdd-accent hover:underline"
                          >
                            {src.name}
                            <ExternalLink className="w-3 h-3" />
                          </a>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
