"use client"

import { cn } from "@/lib/utils"
import type { ReactNode } from "react"

interface BadgeProps {
  children: ReactNode
  variant?: "default" | "sage" | "sand" | "outline"
  size?: "sm" | "md"
  className?: string
}

export function Badge({ children, variant = "default", size = "sm", className }: BadgeProps) {
  const variantClasses = {
    default: "bg-muted text-muted-foreground",
    sage: "bg-sage-light/50 text-sage",
    sand: "bg-sand text-foreground",
    outline: "border border-border bg-transparent text-muted-foreground",
  }

  const sizeClasses = {
    sm: "px-2 py-0.5 text-xs",
    md: "px-3 py-1 text-sm",
  }

  return (
    <span
      className={cn(
        "inline-flex items-center font-medium rounded-sm",
        variantClasses[variant],
        sizeClasses[size],
        className,
      )}
    >
      {children}
    </span>
  )
}
