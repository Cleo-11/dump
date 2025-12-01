"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import Link from "next/link"
import { TabButton } from "@/components/dump/tab-button"
import { ToggleSwitch } from "@/components/dump/toggle-switch"
import { Slider } from "@/components/dump/slider"
import { PaperCard } from "@/components/dump/paper-card"
import { useTheme } from "@/components/dump/theme-provider"

const sidebarItems = [
  { id: "home", label: "Home", href: "/dashboard" },
  { id: "ai-engine", label: "AI Engine", href: "/dashboard" },
  { id: "playlists", label: "Playlists", href: "/playlists" },
  { id: "auto-dump", label: "Auto-Dump", href: "/dashboard" },
  { id: "settings", label: "Settings", href: "/settings" },
]

export default function SettingsPage() {
  const [notifications, setNotifications] = useState(true)
  const [emailDigest, setEmailDigest] = useState(false)
  const { theme, toggleTheme } = useTheme()
  const [explicitContent, setExplicitContent] = useState(true)
  const [autoPlay, setAutoPlay] = useState(true)
  const [maxSongsPerDay, setMaxSongsPerDay] = useState(10)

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
                  <TabButton active={item.id === "settings"}>{item.label}</TabButton>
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
          <div className="max-w-3xl mx-auto">
            {/* Header */}
            <motion.div
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.4 }}
              className="mb-8"
            >
              <h1 className="text-3xl font-bold text-foreground mb-2">Settings</h1>
              <p className="text-muted-foreground">Manage your account and preferences.</p>
            </motion.div>

            {/* Settings sections */}
            <div className="space-y-8">
              {/* Account section */}
              <motion.section
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.4, delay: 0.1 }}
              >
                <h2 className="text-sm font-medium text-foreground uppercase tracking-wider mb-4">Account</h2>
                <PaperCard elevated className="divide-y divide-border">
                  <div className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="font-medium text-foreground">Spotify Connection</h3>
                        <p className="text-sm text-muted-foreground mt-0.5">Connected as john.doe@email.com</p>
                      </div>
                      <button className="px-4 py-2 text-sm text-destructive hover:text-destructive/80 transition-colors">
                        Disconnect
                      </button>
                    </div>
                  </div>
                  <div className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="font-medium text-foreground">Plan</h3>
                        <p className="text-sm text-muted-foreground mt-0.5">Free Plan — 5 playlists max</p>
                      </div>
                      <button className="px-4 py-2 text-sm font-medium bg-foreground text-background rounded-sm hover:bg-foreground/90 transition-colors">
                        Upgrade
                      </button>
                    </div>
                  </div>
                </PaperCard>
              </motion.section>

              {/* Notifications section */}
              <motion.section
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.4, delay: 0.2 }}
              >
                <h2 className="text-sm font-medium text-foreground uppercase tracking-wider mb-4">Notifications</h2>
                <PaperCard elevated className="divide-y divide-border">
                  <div className="p-6">
                    <ToggleSwitch
                      checked={notifications}
                      onChange={setNotifications}
                      label="Push Notifications"
                      description="Get notified when new songs are added to your playlists"
                    />
                  </div>
                  <div className="p-6">
                    <ToggleSwitch
                      checked={emailDigest}
                      onChange={setEmailDigest}
                      label="Weekly Email Digest"
                      description="Receive a summary of your playlist activity"
                    />
                  </div>
                </PaperCard>
              </motion.section>

              {/* Playback section */}
              <motion.section
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.4, delay: 0.3 }}
              >
                <h2 className="text-sm font-medium text-foreground uppercase tracking-wider mb-4">Playback</h2>
                <PaperCard elevated className="divide-y divide-border">
                  <div className="p-6">
                    <ToggleSwitch
                      checked={explicitContent}
                      onChange={setExplicitContent}
                      label="Allow Explicit Content"
                      description="Include songs with explicit lyrics in recommendations"
                    />
                  </div>
                  <div className="p-6">
                    <ToggleSwitch
                      checked={autoPlay}
                      onChange={setAutoPlay}
                      label="Auto-Play Previews"
                      description="Automatically play song previews when hovering"
                    />
                  </div>
                </PaperCard>
              </motion.section>

              {/* Auto-Dump limits */}
              <motion.section
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.4, delay: 0.4 }}
              >
                <h2 className="text-sm font-medium text-foreground uppercase tracking-wider mb-4">Auto-Dump Limits</h2>
                <PaperCard elevated>
                  <div className="p-6">
                    <Slider
                      value={maxSongsPerDay}
                      onChange={setMaxSongsPerDay}
                      min={1}
                      max={50}
                      label="Maximum songs per day"
                    />
                    <p className="text-xs text-muted-foreground mt-3">
                      Limit how many songs dump can automatically add to your playlists each day.
                    </p>
                  </div>
                </PaperCard>
              </motion.section>

              {/* Appearance */}
              <motion.section
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.4, delay: 0.5 }}
              >
                <h2 className="text-sm font-medium text-foreground uppercase tracking-wider mb-4">Appearance</h2>
                <PaperCard elevated>
                  <div className="p-6">
                    <ToggleSwitch
                      checked={theme === "dark"}
                      onChange={toggleTheme}
                      label="Dark Mode"
                      description="Use dark theme across the application"
                    />
                  </div>
                </PaperCard>
              </motion.section>

              {/* Danger zone */}
              <motion.section
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.4, delay: 0.6 }}
              >
                <h2 className="text-sm font-medium text-destructive uppercase tracking-wider mb-4">Danger Zone</h2>
                <PaperCard elevated className="border border-destructive/20">
                  <div className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="font-medium text-foreground">Delete Account</h3>
                        <p className="text-sm text-muted-foreground mt-0.5">
                          Permanently delete your account and all data
                        </p>
                      </div>
                      <button className="px-4 py-2 text-sm font-medium text-destructive border border-destructive rounded-sm hover:bg-destructive/10 transition-colors">
                        Delete Account
                      </button>
                    </div>
                  </div>
                </PaperCard>
              </motion.section>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
