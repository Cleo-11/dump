"use client"

import { useState } from "react"
import { cn } from "@/lib/utils"
import { Badge } from "./badge"

interface PlaylistCardProps {
  name: string
  trackCount: number
  coverArt?: string
  isAutoDump?: boolean
  lastUpdated?: string
  rotation?: number
  className?: string
  onClick?: () => void
}

export function PlaylistCard({
  name,
  trackCount,
  coverArt,
  isAutoDump = false,
  lastUpdated,
  rotation = 0,
  className,
  onClick,
}: PlaylistCardProps) {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <div
      className={cn("relative cursor-pointer transition-all duration-300", className)}
      style={{
        transform: isHovered ? "translateY(-8px) rotate(0deg)" : `rotate(${rotation}deg)`,
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={onClick}
    >
      {/* Index card / polaroid frame */}
      <div
        className={cn(
          "relative bg-paper rounded-sm p-3 pb-6 transition-shadow duration-300",
          isHovered
            ? "shadow-[0_8px_16px_rgba(0,0,0,0.12),0_16px_32px_rgba(0,0,0,0.08)]"
            : "shadow-[0_2px_4px_rgba(0,0,0,0.06),0_4px_8px_rgba(0,0,0,0.04)]",
        )}
      >
        {/* Cover art */}
        <div className="relative aspect-square w-full bg-muted rounded-sm overflow-hidden mb-4">
          {coverArt ? (
            <img src={coverArt || "/placeholder.svg"} alt={name} className="w-full h-full object-cover" />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-sage/20 via-sand to-paper-alt flex items-center justify-center">
              <svg className="w-12 h-12 text-muted-foreground/40" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z" />
              </svg>
            </div>
          )}

          {/* Auto-dump badge */}
          {isAutoDump && (
            <div className="absolute top-2 right-2">
              <Badge variant="sage" size="sm">
                Auto
              </Badge>
            </div>
          )}
        </div>

        {/* Playlist info */}
        <div className="space-y-1">
          <h3 className="font-medium text-foreground truncate">{name}</h3>
          <div className="flex items-center gap-2">
            <span className="text-sm text-muted-foreground">{trackCount} tracks</span>
            {lastUpdated && (
              <>
                <span className="text-muted-foreground/40">·</span>
                <span className="text-xs text-muted-foreground">{lastUpdated}</span>
              </>
            )}
          </div>
        </div>

        {/* Sticky note tag effect */}
        <div
          className={cn(
            "absolute -bottom-2 -right-2 px-2 py-1 text-xs font-medium rounded-sm transition-all duration-300",
            isAutoDump ? "bg-sage-light/60 text-sage" : "bg-sand text-muted-foreground",
            isHovered ? "translate-y-1" : "",
          )}
          style={{ transform: `rotate(${isHovered ? 0 : 3}deg)` }}
        >
          {trackCount} songs
        </div>
      </div>
    </div>
  )
}
