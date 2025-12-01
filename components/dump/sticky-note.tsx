"use client"

import type { ReactNode } from "react"
import { cn } from "@/lib/utils"

interface StickyNoteProps {
  children: ReactNode
  className?: string
  color?: "default" | "sage" | "sand"
  rotation?: number
}

export function StickyNote({ children, className, color = "default", rotation = 0 }: StickyNoteProps) {
  const colorClasses = {
    default: "bg-sand/60",
    sage: "bg-sage-light/40",
    sand: "bg-paper-alt",
  }

  return (
    <div
      className={cn(
        "relative p-4 rounded-sm",
        colorClasses[color],
        "shadow-[0_1px_3px_rgba(0,0,0,0.08),2px_2px_0_rgba(0,0,0,0.02)]",
        className,
      )}
      style={{ transform: rotation ? `rotate(${rotation}deg)` : undefined }}
    >
      {children}
    </div>
  )
}
