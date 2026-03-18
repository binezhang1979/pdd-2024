'use client'

import { useState, type ReactNode } from 'react'
import { ChevronDown } from 'lucide-react'

interface RetroLink {
  label: string
  url: string
}

interface RiskItem {
  title: string
  key?: boolean
  detail: ReactNode
  quote?: string
  quotePage?: string
  retrospect?: string
  retroLinks?: RetroLink[]
}

interface RiskDetailCardProps {
  category: string
  categoryEn: string
  level: 'high' | 'medium' | 'low'
  itemCount: number
  page: string
  items: RiskItem[]
}

const levelStyles = {
  high: { dot: 'bg-red-500', badge: 'bg-red-50 text-red-600 border border-red-200', label: '高' },
  medium: { dot: 'bg-amber-500', badge: 'bg-amber-50 text-amber-600 border border-amber-200', label: '中' },
  low: { dot: 'bg-green-500', badge: 'bg-green-50 text-green-600 border border-green-200', label: '低' },
}

export default function RiskDetailCard({ category, categoryEn, level, itemCount, page, items }: RiskDetailCardProps) {
  const [expandedItems, setExpandedItems] = useState<Set<number>>(new Set([0]))
  const style = levelStyles[level]

  const toggleItem = (index: number) => {
    setExpandedItems((prev) => {
      const next = new Set(prev)
      if (next.has(index)) next.delete(index)
      else next.add(index)
      return next
    })
  }

  const allExpanded = expandedItems.size === items.length
  const toggleAll = () => {
    if (allExpanded) setExpandedItems(new Set())
    else setExpandedItems(new Set(items.map((_, i) => i)))
  }

  return (
    <div className="bg-white rounded-xl border border-pdd-border p-6 mb-5">
      {/* 卡片头部 */}
      <div className="flex items-start justify-between mb-1">
        <div className="flex items-center gap-2.5">
          <span className={`w-3 h-3 rounded-full ${style.dot}`} />
          <h2 className="text-lg font-bold text-pdd-navy">{category}</h2>
          <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${style.badge}`}>
            {style.label}
          </span>
        </div>
        <button
          onClick={toggleAll}
          className="text-xs text-pdd-accent hover:underline flex-shrink-0"
        >
          {allExpanded ? '全部收起' : '全部展开'}
        </button>
      </div>
      <p className="text-xs text-pdd-muted ml-[22px] mb-6">
        {categoryEn} · {itemCount} 项 · {page}+
      </p>

      {/* 风险条目列表 */}
      <div className="space-y-0 divide-y divide-pdd-border">
        {items.map((item, i) => {
          const expanded = expandedItems.has(i)
          return (
            <div key={i} className="py-4 first:pt-0">
              {/* 条目标题行 */}
              <button
                onClick={() => toggleItem(i)}
                className="w-full flex items-center justify-between gap-3 text-left group"
              >
                <div className="flex items-start gap-3 min-w-0">
                  <span className="text-sm text-pdd-muted font-medium flex-shrink-0 w-5 text-right">
                    {i + 1}.
                  </span>
                  <span className="text-sm text-pdd-navy group-hover:text-pdd-accent transition-colors">
                    {item.title}
                  </span>
                </div>
                <div className="flex items-center gap-2 flex-shrink-0">
                  {item.key && (
                    <span className="text-xs px-2 py-0.5 rounded border border-red-200 text-red-500 font-medium">
                      关键
                    </span>
                  )}
                  <ChevronDown
                    size={16}
                    className={`text-pdd-muted transition-transform ${expanded ? 'rotate-180' : ''}`}
                  />
                </div>
              </button>

              {/* 展开内容 */}
              {expanded && (
                <div className="ml-8 mt-3 space-y-3">
                  {/* 详细说明 */}
                  <p className="text-sm text-pdd-navy/80 leading-relaxed">
                    {item.detail}
                  </p>

                  {/* 英文原文引用 */}
                  {item.quote && (
                    <div>
                      <p className="text-sm text-pdd-navy/50 italic leading-relaxed line-clamp-2">
                        &ldquo;{item.quote}&rdquo;
                      </p>
                      {item.quotePage && (
                        <p className="text-xs text-pdd-muted mt-1">— 20-F, {item.quotePage}</p>
                      )}
                    </div>
                  )}

                  {/* 2025 回看 */}
                  {item.retrospect && (
                    <div className="bg-blue-50 rounded-lg px-4 py-2.5">
                      <p className="text-sm">
                        <span className="text-blue-600 font-semibold">2025 回看：</span>
                        <span className="text-blue-800">{item.retrospect}</span>
                      </p>
                      {item.retroLinks && item.retroLinks.length > 0 && (
                        <div className="flex flex-wrap gap-x-4 gap-y-1 mt-1.5">
                          {item.retroLinks.map((link, li) => (
                            <a
                              key={li}
                              href={link.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-xs text-blue-500 hover:text-blue-700 hover:underline"
                            >
                              [{li + 1}] {link.label} ↗
                            </a>
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
