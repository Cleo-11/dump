"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import Link from "next/link"
import { PlaylistCard } from "@/components/dump/playlist-card"
import { TabButton } from "@/components/dump/tab-button"
import { Badge } from "@/components/dump/badge"

const mockPlaylists = [
  { id: 1, name: "Discover Weekly Mix", trackCount: 50, isAutoDump: true, lastUpdated: "2 hours ago" },
  { id: 2, name: "Late Night Vibes", trackCount: 127, isAutoDump: true, lastUpdated: "Yesterday" },
  { id: 3, name: "Workout Energy", trackCount: 45, isAutoDump: false, lastUpdated: "3 days ago" },
  { id: 4, name: "Chill Electronic", trackCount: 89, isAutoDump: true, lastUpdated: "1 hour ago" },
  { id: 5, name: "Road Trip Songs", trackCount: 73, isAutoDump: false, lastUpdated: "1 week ago" },
  { id: 6, name: "Focus & Study", trackCount: 62, isAutoDump: false, lastUpdated: "5 days ago" },
  { id: 7, name: "Summer Hits 2024", trackCount: 34, isAutoDump: false, lastUpdated: "2 weeks ago" },
  { id: 8, name: "Indie Favorites", trackCount: 156, isAutoDump: true, lastUpdated: "4 hours ago" },
]

const sidebarItems = [
  { id: "home", label: "Home", href: "/dashboard" },
  { id: "ai-engine", label: "AI Engine", href: "/dashboard" },
  { id: "playlists", label: "Playlists", href: "/playlists" },
  { id: "auto-dump", label: "Auto-Dump", href: "/dashboard" },
  { id: "settings", label: "Settings", href: "/settings" },
]

export default function PlaylistsPage() {
  const [filter, setFilter] = useState<"all" | "auto-dump">("all")
  const [selectedPlaylist, setSelectedPlaylist] = useState<number | null>(null)

  const filteredPlaylists = filter === "all" ? mockPlaylists : mockPlaylists.filter((p) => p.isAutoDump)

  const rotations = [-2, 1, -1, 2, -1.5, 1.5, -0.5, 1]

  return (
    <div className="min-h-screen bg-background paper-texture">
      <div className="flex">
        {/* Sidebar */}
        <aside className="fixed left-0 top-0 bottom-0 w-64 bg-sidebar border-r border-sidebar-border z-40">
          <div className="p-6 border-b border-sidebar-border">
            <Link href="/" className="text-2xl font-bold tracking-tight text-foreground">
              dump
            </Link>
          </div>

          <nav className="py-4">
            <div className="space-y-1 px-2">
              {sidebarItems.map((item) => (
                <Link key={item.id} href={item.href}>
                  <TabButton active={item.id === "playlists"}>{item.label}</TabButton>
                </Link>
              ))}
            </div>
          </nav>

          <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-sidebar-border">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-sage-light/50 flex items-center justify-center">
                <span className="text-sm font-medium text-sage">JD</span>
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-sm font-medium text-foreground truncate">John Doe</div>
                <div className="text-xs text-muted-foreground truncate">Free Plan</div>
              </div>
            </div>
          </div>
        </aside>

        {/* Main content */}
        <main className="flex-1 ml-64 p-8">
          <div className="max-w-6xl mx-auto">
            {/* Header */}
            <motion.div
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.4 }}
              className="mb-8"
            >
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h1 className="text-3xl font-bold text-foreground mb-2">Your Playlists</h1>
                  <p className="text-muted-foreground">Manage and enhance your Spotify playlists with dump.</p>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant={filter === "all" ? "sage" : "outline"}>{mockPlaylists.length} total</Badge>
                </div>
              </div>

              {/* Filter tabs */}
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setFilter("all")}
                  className={`px-4 py-2 text-sm font-medium rounded-sm transition-colors ${
                    filter === "all"
                      ? "bg-foreground text-background"
                      : "bg-paper text-muted-foreground hover:text-foreground"
                  }`}
                >
                  All Playlists
                </button>
                <button
                  onClick={() => setFilter("auto-dump")}
                  className={`px-4 py-2 text-sm font-medium rounded-sm transition-colors ${
                    filter === "auto-dump"
                      ? "bg-foreground text-background"
                      : "bg-paper text-muted-foreground hover:text-foreground"
                  }`}
                >
                  Auto-Dump Enabled
                </button>
              </div>
            </motion.div>

            {/* Playlist grid */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {filteredPlaylists.map((playlist, index) => (
                <motion.div
                  key={playlist.id}
                  initial={{ y: 40, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                >
                  <PlaylistCard
                    name={playlist.name}
                    trackCount={playlist.trackCount}
                    isAutoDump={playlist.isAutoDump}
                    lastUpdated={playlist.lastUpdated}
                    rotation={rotations[index % rotations.length]}
                    onClick={() => setSelectedPlaylist(playlist.id)}
                  />
                </motion.div>
              ))}
            </div>

            {/* Empty state for filtered results */}
            {filteredPlaylists.length === 0 && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-16">
                <div className="paper-card inline-block p-8">
                  <svg
                    className="w-12 h-12 text-muted-foreground mx-auto mb-4"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M9 9l10.5-3m0 6.553v3.75a2.25 2.25 0 01-1.632 2.163l-1.32.377a1.803 1.803 0 11-.99-3.467l2.31-.66a2.25 2.25 0 001.632-2.163zm0 0V2.25L9 5.25v10.303m0 0v3.75a2.25 2.25 0 01-1.632 2.163l-1.32.377a1.803 1.803 0 01-.99-3.467l2.31-.66A2.25 2.25 0 009 15.553z"
                    />
                  </svg>
                  <h3 className="text-lg font-medium text-foreground mb-2">No playlists found</h3>
                  <p className="text-muted-foreground">
                    Try adjusting your filter or enable auto-dump on more playlists.
                  </p>
                </div>
              </motion.div>
            )}
          </div>
        </main>
      </div>
    </div>
  )
}
