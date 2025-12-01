"use client"

import type { ReactNode } from "react"
import { cn } from "@/lib/utils"

interface PaperCardProps {
  children: ReactNode
  className?: string
  elevated?: boolean
  rotation?: number
  stacked?: boolean
  stackOffset?: number
  onClick?: () => void
}

export function PaperCard({
  children,
  className,
  elevated = false,
  rotation = 0,
  stacked = false,
  stackOffset = 1,
  onClick,
}: PaperCardProps) {
  return (
    <div
      className={cn("relative", className)}
      style={{ transform: rotation ? `rotate(${rotation}deg)` : undefined }}
      onClick={onClick}
    >
      {stacked && (
        <>
          <div
            className="absolute inset-0 bg-paper-alt rounded-sm shadow-sm"
            style={{
              transform: `rotate(${2 * stackOffset}deg) translate(${4 * stackOffset}px, ${4 * stackOffset}px)`,
            }}
          />
          <div
            className="absolute inset-0 bg-sand/40 rounded-sm shadow-sm"
            style={{
              transform: `rotate(${-1 * stackOffset}deg) translate(${2 * stackOffset}px, ${2 * stackOffset}px)`,
            }}
          />
        </>
      )}
      <div
        className={cn(
          "relative bg-paper rounded-sm transition-all duration-300",
          elevated
            ? "shadow-[0_2px_4px_rgba(0,0,0,0.06),0_4px_8px_rgba(0,0,0,0.06),0_8px_16px_rgba(0,0,0,0.04)]"
            : "shadow-[0_1px_2px_rgba(0,0,0,0.04),0_2px_4px_rgba(0,0,0,0.04),0_4px_8px_rgba(0,0,0,0.03)]",
        )}
      >
        {children}
      </div>
    </div>
  )
}
