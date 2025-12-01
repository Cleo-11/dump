"use client"

import { useState } from "react"
import { cn } from "@/lib/utils"
import { Slider } from "./slider"

interface AIPreferencesModalProps {
  isOpen: boolean
  onClose: () => void
}

export function AIPreferencesModal({ isOpen, onClose }: AIPreferencesModalProps) {
  const [similarity, setSimilarity] = useState(75)
  const [energy, setEnergy] = useState(50)
  const [tempo, setTempo] = useState(50)
  const [acousticness, setAcousticness] = useState(30)
  const [notes, setNotes] = useState("")

  const genres = ["Electronic", "Indie", "Alternative", "Rock", "Pop", "Jazz", "Classical", "Hip-Hop"]
  const [selectedGenres, setSelectedGenres] = useState<string[]>(["Electronic", "Indie"])

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-foreground/20 backdrop-blur-sm" onClick={onClose} />

      {/* Modal - stacked paper effect */}
      <div className="relative w-full max-w-lg">
        {/* Background papers */}
        <div className="absolute inset-0 bg-paper-alt rounded-sm transform rotate-2 translate-x-3 translate-y-3 shadow-lg" />
        <div className="absolute inset-0 bg-sand/60 rounded-sm transform -rotate-1 translate-x-1.5 translate-y-1.5 shadow-md" />

        {/* Main modal */}
        <div className="relative bg-paper rounded-sm shadow-xl max-h-[80vh] overflow-hidden">
          {/* Header - looks like a taped paper header */}
          <div className="relative px-6 py-4 border-b border-border">
            <div className="absolute -top-1 left-8 w-16 h-4 bg-sand/80 rounded-sm" />
            <div className="absolute -top-1 right-12 w-12 h-4 bg-sage-light/60 rounded-sm transform rotate-2" />

            <h2 className="text-xl font-semibold text-foreground">AI Preferences</h2>
            <p className="text-sm text-muted-foreground mt-1">Fine-tune how dump finds similar music</p>
          </div>

          {/* Content */}
          <div className="p-6 space-y-6 overflow-y-auto max-h-[60vh]">
            {/* Similarity threshold */}
            <div className="space-y-4">
              <h3 className="text-sm font-medium text-foreground uppercase tracking-wider">Similarity Threshold</h3>
              <Slider value={similarity} onChange={setSimilarity} min={50} max={100} label="Minimum match score" />
              <p className="text-xs text-muted-foreground">
                Higher values mean stricter matching. Lower values allow more variety.
              </p>
            </div>

            {/* Audio features */}
            <div className="space-y-4">
              <h3 className="text-sm font-medium text-foreground uppercase tracking-wider">Audio Features</h3>
              <Slider value={energy} onChange={setEnergy} label="Energy preference" />
              <Slider value={tempo} onChange={setTempo} label="Tempo preference" />
              <Slider value={acousticness} onChange={setAcousticness} label="Acousticness" />
            </div>

            {/* Genre preferences */}
            <div className="space-y-4">
              <h3 className="text-sm font-medium text-foreground uppercase tracking-wider">Genre Boundaries</h3>
              <div className="flex flex-wrap gap-2">
                {genres.map((genre) => (
                  <button
                    key={genre}
                    onClick={() => {
                      setSelectedGenres((prev) =>
                        prev.includes(genre) ? prev.filter((g) => g !== genre) : [...prev, genre],
                      )
                    }}
                    className={cn(
                      "px-3 py-1.5 text-sm rounded-sm transition-colors",
                      selectedGenres.includes(genre)
                        ? "bg-sage text-accent-foreground"
                        : "bg-muted text-muted-foreground hover:bg-muted/80",
                    )}
                  >
                    {genre}
                  </button>
                ))}
              </div>
            </div>

            {/* Natural language input - notes section */}
            <div className="space-y-3">
              <h3 className="text-sm font-medium text-foreground uppercase tracking-wider">Additional Notes</h3>
              <div className="relative">
                <div className="absolute -inset-1 bg-sand/40 rounded-sm transform rotate-1" />
                <textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Describe your ideal music in plain language... e.g., 'I want more upbeat songs with synths, but nothing too aggressive'"
                  className="relative w-full h-28 px-4 py-3 bg-paper border border-border rounded-sm text-sm text-foreground placeholder:text-muted-foreground resize-none focus:outline-none focus:ring-2 focus:ring-sage/50"
                />
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="px-6 py-4 border-t border-border bg-paper-alt/30 flex items-center justify-end gap-3">
            <button
              onClick={onClose}
              className="px-4 py-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={onClose}
              className="px-4 py-2 text-sm font-medium bg-foreground text-background rounded-sm hover:bg-foreground/90 transition-colors"
            >
              Update Preferences
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
