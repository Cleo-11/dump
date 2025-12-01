"use client"

import { cn } from "@/lib/utils"

interface NowPlayingCardProps {
  title: string
  artist: string
  album: string
  albumArt?: string
  progress: number
  duration: number
  isPlaying?: boolean
  className?: string
}

function formatTime(seconds: number) {
  const mins = Math.floor(seconds / 60)
  const secs = Math.floor(seconds % 60)
  return `${mins}:${secs.toString().padStart(2, "0")}`
}

export function NowPlayingCard({
  title,
  artist,
  album,
  albumArt,
  progress,
  duration,
  isPlaying = true,
  className,
}: NowPlayingCardProps) {
  const progressPercentage = (progress / duration) * 100

  return (
    <div className={cn("relative", className)}>
      {/* Stacked papers effect */}
      <div className="absolute inset-0 bg-paper-alt rounded-sm transform rotate-2 translate-x-2 translate-y-2 shadow-sm" />
      <div className="absolute inset-0 bg-sand/40 rounded-sm transform -rotate-1 translate-x-1 translate-y-1 shadow-sm" />

      {/* Main card */}
      <div className="relative bg-paper rounded-sm shadow-[0_2px_4px_rgba(0,0,0,0.06),0_4px_8px_rgba(0,0,0,0.06),0_8px_16px_rgba(0,0,0,0.04)] p-6">
        <div className="text-xs text-muted-foreground uppercase tracking-wider mb-4">
          {isPlaying ? "Now Playing" : "Paused"}
        </div>

        <div className="flex items-start gap-6">
          {/* Album art with polaroid effect */}
          <div className="relative flex-shrink-0">
            <div className="absolute -inset-2 bg-paper border border-border rounded-sm shadow-md" />
            <div className="relative w-28 h-28 bg-muted rounded-sm overflow-hidden">
              {albumArt ? (
                <img src={albumArt || "/placeholder.svg"} alt={album} className="w-full h-full object-cover" />
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-sage/30 to-sand flex items-center justify-center">
                  <svg className="w-12 h-12 text-sage/50" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z" />
                  </svg>
                </div>
              )}
            </div>
          </div>

          {/* Track info */}
          <div className="flex-1 min-w-0">
            <h3 className="text-xl font-semibold text-foreground truncate">{title}</h3>
            <p className="text-muted-foreground truncate">{artist}</p>
            <p className="text-sm text-muted-foreground/70 truncate">{album}</p>

            {/* Progress bar */}
            <div className="mt-6">
              <div className="relative h-1.5 bg-border rounded-full overflow-hidden">
                <div
                  className="absolute inset-y-0 left-0 bg-sage rounded-full transition-all duration-300"
                  style={{ width: `${progressPercentage}%` }}
                />
              </div>
              <div className="flex justify-between text-xs text-muted-foreground mt-2 font-mono">
                <span>{formatTime(progress)}</span>
                <span>{formatTime(duration)}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Playback controls */}
        <div className="flex items-center justify-center gap-6 mt-6 pt-6 border-t border-border">
          <button className="p-2 text-muted-foreground hover:text-foreground transition-colors">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M6 6h2v12H6zm3.5 6l8.5 6V6z" />
            </svg>
          </button>
          <button className="p-3 bg-foreground text-background rounded-full hover:bg-foreground/90 transition-colors">
            {isPlaying ? (
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" />
              </svg>
            ) : (
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M8 5v14l11-7z" />
              </svg>
            )}
          </button>
          <button className="p-2 text-muted-foreground hover:text-foreground transition-colors">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M6 18l8.5-6L6 6v12zM16 6v12h2V6h-2z" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  )
}
