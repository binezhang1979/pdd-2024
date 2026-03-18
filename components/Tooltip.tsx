'use client'

import { useState, useRef, type ReactNode } from 'react'

interface TooltipProps {
  trigger: ReactNode
  children: ReactNode
}

export default function Tooltip({ trigger, children }: TooltipProps) {
  const [show, setShow] = useState(false)
  const timeout = useRef<ReturnType<typeof setTimeout>>(null)

  const open = () => {
    if (timeout.current) clearTimeout(timeout.current)
    setShow(true)
  }
  const close = () => {
    timeout.current = setTimeout(() => setShow(false), 150)
  }

  return (
    <span className="relative inline-block">
      <span
        onMouseEnter={open}
        onMouseLeave={close}
        className="border-b border-dashed border-pdd-accent text-pdd-accent cursor-help"
      >
        {trigger}
      </span>
      {show && (
        <span
          onMouseEnter={open}
          onMouseLeave={close}
          className="absolute z-50 bottom-full left-0 mb-2 w-[420px] bg-amber-50 border border-amber-200 rounded-xl p-4 shadow-lg"
        >
          {children}
          <span className="absolute top-full left-4 -mt-px border-8 border-transparent border-t-amber-200" />
        </span>
      )}
    </span>
  )
}
