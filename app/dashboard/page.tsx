"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { TabButton } from "@/components/dump/tab-button"
import { NowPlayingCard } from "@/components/dump/now-playing-card"
import { RecommendationCard } from "@/components/dump/recommendation-card"
import { StickyNote } from "@/components/dump/sticky-note"
import { ToggleSwitch } from "@/components/dump/toggle-switch"
import { AIPreferencesModal } from "@/components/dump/ai-preferences-modal"
import { Badge } from "@/components/dump/badge"
import Link from "next/link"

const sidebarItems = [
  {
    id: "home",
    label: "Home",
    icon: (
      <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M2.25 12l8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25"
        />
      </svg>
    ),
  },
  {
    id: "ai-engine",
    label: "AI Engine",
    icon: (
      <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456zM16.894 20.567L16.5 21.75l-.394-1.183a2.25 2.25 0 00-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 001.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 001.423 1.423l1.183.394-1.183.394a2.25 2.25 0 00-1.423 1.423z"
        />
      </svg>
    ),
  },
  {
    id: "playlists",
    label: "Playlists",
    icon: (
      <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M9 9l10.5-3m0 6.553v3.75a2.25 2.25 0 01-1.632 2.163l-1.32.377a1.803 1.803 0 11-.99-3.467l2.31-.66a2.25 2.25 0 001.632-2.163zm0 0V2.25L9 5.25v10.303m0 0v3.75a2.25 2.25 0 01-1.632 2.163l-1.32.377a1.803 1.803 0 01-.99-3.467l2.31-.66A2.25 2.25 0 009 15.553z"
        />
      </svg>
    ),
  },
  {
    id: "auto-dump",
    label: "Auto-Dump",
    icon: (
      <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0013.803-3.7M4.031 9.865a8.25 8.25 0 0113.803-3.7l3.181 3.182m0-4.991v4.99"
        />
      </svg>
    ),
  },
  {
    id: "settings",
    label: "Settings",
    icon: (
      <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M9.594 3.94c.09-.542.56-.94 1.11-.94h2.593c.55 0 1.02.398 1.11.94l.213 1.281c.063.374.313.686.645.87.074.04.147.083.22.127.324.196.72.257 1.075.124l1.217-.456a1.125 1.125 0 011.37.49l1.296 2.247a1.125 1.125 0 01-.26 1.431l-1.003.827c-.293.24-.438.613-.431.992a6.759 6.759 0 010 .255c-.007.378.138.75.43.99l1.005.828c.424.35.534.954.26 1.43l-1.298 2.247a1.125 1.125 0 01-1.369.491l-1.217-.456c-.355-.133-.75-.072-1.076.124a6.57 6.57 0 01-.22.128c-.331.183-.581.495-.644.869l-.213 1.28c-.09.543-.56.941-1.11.941h-2.594c-.55 0-1.02-.398-1.11-.94l-.213-1.281c-.062-.374-.312-.686-.644-.87a6.52 6.52 0 01-.22-.127c-.325-.196-.72-.257-1.076-.124l-1.217.456a1.125 1.125 0 01-1.369-.49l-1.297-2.247a1.125 1.125 0 01.26-1.431l1.004-.827c.292-.24.437-.613.43-.992a6.932 6.932 0 010-.255c.007-.378-.138-.75-.43-.99l-1.004-.828a1.125 1.125 0 01-.26-1.43l1.297-2.247a1.125 1.125 0 011.37-.491l1.216.456c.356.133.751.072 1.076-.124.072-.044.146-.087.22-.128.332-.183.582-.495.644-.869l.214-1.281z"
        />
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
  },
]

const mockRecommendations = [
  { title: "Digital Love", artist: "Daft Punk", similarity: 94, features: ["Synth", "Disco", "Electronic"] },
  { title: "Midnight City", artist: "M83", similarity: 91, features: ["Synth", "Indie", "Atmospheric"] },
  { title: "Innerbloom", artist: "RÜFÜS DU SOL", similarity: 88, features: ["Progressive", "Deep House"] },
  { title: "Dissolve", artist: "Absofacto", similarity: 85, features: ["Indie Pop", "Electronic"] },
  { title: "Electric Feel", artist: "MGMT", similarity: 82, features: ["Psychedelic", "Indie"] },
]

export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState("home")
  const [autoDumpEnabled, setAutoDumpEnabled] = useState(true)
  const [selectedPlaylist, setSelectedPlaylist] = useState("Discover Weekly Mix")
  const [showPreferencesModal, setShowPreferencesModal] = useState(false)

  return (
    <div className="min-h-screen bg-background paper-texture">
      <div className="flex">
        {/* Sidebar */}
        <motion.aside
          initial={{ x: -20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.4 }}
          className="fixed left-0 top-0 bottom-0 w-64 bg-sidebar border-r border-sidebar-border z-40"
        >
          {/* Logo */}
          <div className="p-6 border-b border-sidebar-border">
            <Link href="/" className="text-2xl font-bold tracking-tight text-foreground">
              dump
            </Link>
          </div>

          {/* Navigation tabs - styled like binder dividers */}
          <nav className="py-4">
            <div className="space-y-1 px-2">
              {sidebarItems.map((item, index) => (
                <motion.div
                  key={item.id}
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                >
                  {item.id === "playlists" ? (
                    <Link href="/playlists">
                      <TabButton active={activeTab === item.id} onClick={() => setActiveTab(item.id)} icon={item.icon}>
                        {item.label}
                      </TabButton>
                    </Link>
                  ) : item.id === "settings" ? (
                    <Link href="/settings">
                      <TabButton active={activeTab === item.id} onClick={() => setActiveTab(item.id)} icon={item.icon}>
                        {item.label}
                      </TabButton>
                    </Link>
                  ) : (
                    <TabButton active={activeTab === item.id} onClick={() => setActiveTab(item.id)} icon={item.icon}>
                      {item.label}
                    </TabButton>
                  )}
                </motion.div>
              ))}
            </div>
          </nav>

          {/* User section at bottom */}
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
        </motion.aside>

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
              <h1 className="text-3xl font-bold text-foreground mb-2">Welcome back</h1>
              <p className="text-muted-foreground">Here is what dump has been working on.</p>
            </motion.div>

            <div className="grid lg:grid-cols-5 gap-8">
              {/* Left column - Now Playing & Auto-Dump */}
              <div className="lg:col-span-2 space-y-6">
                {/* Now Playing */}
                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.4, delay: 0.1 }}
                >
                  <NowPlayingCard
                    title="Something About Us"
                    artist="Daft Punk"
                    album="Discovery"
                    progress={127}
                    duration={232}
                    isPlaying={true}
                  />
                </motion.div>

                {/* Auto-Dump Panel */}
                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.4, delay: 0.2 }}
                  className="space-y-4"
                >
                  <div className="paper-card p-6">
                    <h3 className="text-sm font-medium text-foreground uppercase tracking-wider mb-4">Auto-Dump</h3>

                    <ToggleSwitch
                      checked={autoDumpEnabled}
                      onChange={setAutoDumpEnabled}
                      label="Enable Auto-Dump"
                      description="Automatically add similar songs to your playlists"
                    />

                    {/* Playlist selector */}
                    <div className="mt-4">
                      <label className="text-sm text-muted-foreground mb-2 block">Target Playlist</label>
                      <select
                        value={selectedPlaylist}
                        onChange={(e) => setSelectedPlaylist(e.target.value)}
                        className="w-full px-3 py-2 bg-paper border border-border rounded-sm text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-sage/50"
                      >
                        <option>Discover Weekly Mix</option>
                        <option>Late Night Vibes</option>
                        <option>Workout Playlist</option>
                        <option>Chill Electronic</option>
                      </select>
                    </div>
                  </div>

                  {/* Status sticky note */}
                  <StickyNote color="sage" rotation={1}>
                    <div className="flex items-center gap-2 mb-2">
                      <div className="w-2 h-2 rounded-full bg-sage animate-pulse" />
                      <span className="text-sm font-medium text-foreground">
                        Auto-dump is {autoDumpEnabled ? "ON" : "OFF"}
                      </span>
                    </div>
                    <p className="text-xs text-muted-foreground">
                      {autoDumpEnabled
                        ? `Currently monitoring "${selectedPlaylist}" and adding similar tracks.`
                        : "Enable auto-dump to automatically enhance your playlists."}
                    </p>
                  </StickyNote>
                </motion.div>

                {/* AI Preferences button */}
                <motion.button
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.4, delay: 0.3 }}
                  onClick={() => setShowPreferencesModal(true)}
                  className="w-full paper-card p-4 text-left hover:shadow-lg transition-shadow"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-sm font-medium text-foreground">AI Preferences</h3>
                      <p className="text-xs text-muted-foreground mt-0.5">Customize how dump finds music</p>
                    </div>
                    <svg
                      className="w-5 h-5 text-muted-foreground"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                </motion.button>
              </div>

              {/* Right column - Recommendations */}
              <div className="lg:col-span-3">
                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.4, delay: 0.2 }}
                >
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h2 className="text-lg font-semibold text-foreground">AI Recommendations</h2>
                      <p className="text-sm text-muted-foreground">Based on your current track</p>
                    </div>
                    <Badge variant="sage">{mockRecommendations.length} found</Badge>
                  </div>

                  {/* Stacked recommendation cards */}
                  <div className="space-y-3">
                    {mockRecommendations.map((rec, index) => (
                      <motion.div
                        key={rec.title}
                        initial={{ x: 40, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        transition={{ duration: 0.4, delay: 0.3 + index * 0.08 }}
                      >
                        <RecommendationCard
                          title={rec.title}
                          artist={rec.artist}
                          similarity={rec.similarity}
                          features={rec.features}
                          offset={0}
                        />
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        </main>
      </div>

      {/* AI Preferences Modal */}
      <AIPreferencesModal isOpen={showPreferencesModal} onClose={() => setShowPreferencesModal(false)} />
    </div>
  )
}
