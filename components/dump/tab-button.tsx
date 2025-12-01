"use client"

import { cn } from "@/lib/utils"
import type { ReactNode } from "react"

interface TabButtonProps {
  children: ReactNode
  active?: boolean
  onClick?: () => void
  className?: string
  icon?: ReactNode
}

export function TabButton({ children, active = false, onClick, className, icon }: TabButtonProps) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "relative flex items-center gap-3 w-full px-4 py-3 text-left text-sm font-medium transition-all duration-200",
        "rounded-r-sm rounded-l-none",
        active
          ? "bg-paper text-foreground shadow-[2px_0_8px_rgba(0,0,0,0.08),-2px_0_0_var(--sage)] translate-x-1"
          : "text-muted-foreground hover:text-foreground hover:bg-paper-alt/50",
        className,
      )}
    >
      {icon && <span className="w-5 h-5 flex-shrink-0">{icon}</span>}
      <span className="truncate">{children}</span>
      {active && <div className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-8 bg-sage rounded-r" />}
    </button>
  )
}
