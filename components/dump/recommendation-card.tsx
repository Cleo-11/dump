"use client"

import { useState } from "react"
import { cn } from "@/lib/utils"
import { Badge } from "./badge"

interface RecommendationCardProps {
  title: string
  artist: string
  album?: string
  similarity: number
  features?: string[]
  albumArt?: string
  className?: string
  offset?: number
  onAdd?: () => void
  onDismiss?: () => void
}

export function RecommendationCard({
  title,
  artist,
  album,
  similarity,
  features = [],
  albumArt,
  className,
  offset = 0,
  onAdd,
  onDismiss,
}: RecommendationCardProps) {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <div
      className={cn(
        "relative bg-paper rounded-sm transition-all duration-300 cursor-pointer",
        "shadow-[0_1px_2px_rgba(0,0,0,0.04),0_2px_4px_rgba(0,0,0,0.04),0_4px_8px_rgba(0,0,0,0.03)]",
        isHovered && "shadow-[0_4px_8px_rgba(0,0,0,0.08),0_8px_16px_rgba(0,0,0,0.08)] -translate-y-1 translate-x-2",
        className,
      )}
      style={{
        transform: isHovered ? "translateY(-4px) translateX(8px)" : `translateY(${offset * 8}px)`,
        zIndex: isHovered ? 50 : 10 - offset,
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="flex items-center gap-4 p-4">
        {/* Album art */}
        <div className="relative w-16 h-16 flex-shrink-0 bg-muted rounded-sm overflow-hidden">
          {albumArt ? (
            <img src={albumArt || "/placeholder.svg"} alt={album || title} className="w-full h-full object-cover" />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-sage/20 to-sand flex items-center justify-center">
              <svg className="w-6 h-6 text-muted-foreground" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z" />
              </svg>
            </div>
          )}
        </div>

        {/* Track info */}
        <div className="flex-1 min-w-0">
          <h4 className="font-medium text-foreground truncate">{title}</h4>
          <p className="text-sm text-muted-foreground truncate">{artist}</p>
          {features.length > 0 && (
            <div className="flex flex-wrap gap-1 mt-2">
              {features.slice(0, 3).map((feature, i) => (
                <Badge key={i} variant="outline" size="sm">
                  {feature}
                </Badge>
              ))}
            </div>
          )}
        </div>

        {/* Similarity score */}
        <div className="flex flex-col items-end gap-2">
          <div className="text-lg font-mono font-semibold text-sage">{similarity}%</div>
          {isHovered && (
            <div className="flex gap-2">
              <button
                onClick={(e) => {
                  e.stopPropagation()
                  onAdd?.()
                }}
                className="p-1.5 rounded-sm bg-sage text-accent-foreground hover:bg-sage/90 transition-colors"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation()
                  onDismiss?.()
                }}
                className="p-1.5 rounded-sm bg-muted text-muted-foreground hover:bg-muted/80 transition-colors"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
