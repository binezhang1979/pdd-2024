'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  LayoutDashboard,
  Building2,
  TrendingUp,
  DollarSign,
  PieChart,
  Users,
  Scale,
  ArrowRightLeft,
  AlertTriangle,
  Network,
  Mic,
} from 'lucide-react'
import clsx from 'clsx'

const nav = [
  { href: '/',                  icon: LayoutDashboard, label: '概览' },
  { href: '/business',          icon: Building2,       label: '业务概况' },
  { href: '/financials',        icon: DollarSign,      label: '财务数据' },
  { href: '/revenue',           icon: TrendingUp,      label: '收入分析' },
  { href: '/expenses',          icon: PieChart,        label: '费用分析' },
  { href: '/shareholders',      icon: Users,           label: '股东与管理层' },
  { href: '/structure',         icon: Network,         label: '公司架构' },
  { href: '/regulation',        icon: Scale,           label: '监管环境' },
  { href: '/convertible-bonds', icon: ArrowRightLeft,   label: '可转债' },
  { href: '/risks',             icon: AlertTriangle,   label: '风险因素' },
  { href: '/earnings-call',    icon: Mic,             label: '电话会议纪要' },
]

export default function Sidebar() {
  const path = usePathname()
  return (
    <aside className="fixed left-0 top-0 h-screen w-64 bg-pdd-navy text-white flex flex-col z-50">
      {/* Logo */}
      <div className="px-6 py-6 border-b border-white/10">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 bg-pdd-accent rounded-lg flex items-center justify-center text-white font-bold text-sm">P</div>
          <div>
            <p className="font-semibold text-sm leading-tight">PDD Holdings</p>
            <p className="text-pdd-muted text-xs mt-0.5">2024 年报摘要</p>
            <p className="text-pdd-muted text-xs">By Fuqiang & Claude</p>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
        {nav.map(({ href, icon: Icon, label }) => {
          const active = path === href
          return (
            <Link
              key={href}
              href={href}
              className={clsx(
                'flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all',
                active
                  ? 'bg-pdd-accent text-white font-medium'
                  : 'text-white/70 hover:bg-white/10 hover:text-white'
              )}
            >
              <Icon size={16} />
              {label}
            </Link>
          )
        })}
      </nav>

      {/* Footer */}
      <div className="px-6 py-4 border-t border-white/10">
        <p className="text-white/40 text-xs">数据来源：SEC EDGAR 20-F Filing</p>
        <p className="text-white/40 text-xs mt-1">财年截至 2024年12月31日</p>
      </div>
    </aside>
  )
}
