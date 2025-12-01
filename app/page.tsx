"use client"

import { useState } from "react"
import { motion, useScroll, useTransform } from "framer-motion"
import Link from "next/link"
import { ScrollReveal } from "@/components/dump/scroll-reveal"
import { ParallaxLayer } from "@/components/dump/parallax-layer"
import { HoverCard3D } from "@/components/dump/hover-card-3d"
import { AnimatedCounter } from "@/components/dump/animated-counter"
import { MagneticButton } from "@/components/dump/magnetic-button"

export default function LandingPage() {
  const [hoveredFeature, setHoveredFeature] = useState<number | null>(null)
  const { scrollYProgress } = useScroll()
  const heroY = useTransform(scrollYProgress, [0, 0.3], [0, -50])
  const heroOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0.8])

  const features = [
    {
      title: "AI-Powered Discovery",
      description:
        "Our engine analyzes your music taste and finds tracks that fit perfectly with your existing playlists.",
      rotation: -2,
    },
    {
      title: "Automatic Curation",
      description: "Set it and forget it. dump continuously monitors and enhances your playlists while you listen.",
      rotation: 1,
    },
    {
      title: "Fine-Tuned Control",
      description:
        "Adjust similarity thresholds, set genre boundaries, and define exactly how adventurous you want to be.",
      rotation: -1,
    },
  ]

  return (
    <div className="min-h-screen bg-background paper-texture overflow-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-4 bg-background/80 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }}>
            <span className="text-2xl font-bold tracking-tight text-foreground">dump</span>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="flex items-center gap-6"
          >
            <Link href="/dashboard" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Dashboard
            </Link>
            <MagneticButton>
              <Link
                href="/dashboard"
                className="paper-card px-4 py-2 text-sm font-medium text-foreground hover:bg-sand/50 transition-colors inline-block"
              >
                Sign In
              </Link>
            </MagneticButton>
          </motion.div>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="relative pt-32 pb-20 px-6">
        <div className="max-w-7xl mx-auto">
          {/* Layered paper background elements with parallax */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <ParallaxLayer speed={0.3} direction="down">
              <motion.div
                initial={{ opacity: 0, y: 100, rotate: 3 }}
                animate={{ opacity: 1, y: 0, rotate: 3 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="absolute top-40 -left-20 w-96 h-64 bg-paper-alt rounded-sm shadow-lg"
              />
            </ParallaxLayer>
            <ParallaxLayer speed={0.2} direction="up">
              <motion.div
                initial={{ opacity: 0, y: 100, rotate: -2 }}
                animate={{ opacity: 1, y: 0, rotate: -2 }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="absolute top-32 -right-10 w-80 h-56 bg-sand/40 rounded-sm shadow-md"
              />
            </ParallaxLayer>
            <ParallaxLayer speed={0.4} direction="down">
              <motion.div
                initial={{ opacity: 0, y: 100, rotate: 1 }}
                animate={{ opacity: 1, y: 0, rotate: 1 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="absolute top-96 right-20 w-72 h-48 bg-sage-light/30 rounded-sm shadow-sm"
              />
            </ParallaxLayer>
          </div>

          {/* Main content */}
          <motion.div
            style={{ y: heroY, opacity: heroOpacity }}
            className="relative z-10 text-center max-w-4xl mx-auto"
          >
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="mb-8"
            >
              <span className="inline-block px-3 py-1 text-xs font-medium tracking-wider uppercase bg-sage-light/50 text-sage rounded-sm">
                AI-Powered Music Curation
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 40, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
              className="text-7xl md:text-9xl font-bold tracking-tighter text-foreground mb-6"
            >
              dump
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="text-xl md:text-2xl text-muted-foreground mb-12 font-light max-w-2xl mx-auto text-balance"
            >
              AI-powered playlist curation that automatically fills your Spotify playlists with songs you will love.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              <MagneticButton strength={0.2}>
                <Link
                  href="/dashboard"
                  className="group relative inline-flex items-center gap-3 px-8 py-4 bg-foreground text-background font-medium rounded-sm hover:bg-foreground/90 transition-all duration-300 hover:shadow-lg"
                >
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z" />
                  </svg>
                  Connect with Spotify
                </Link>
              </MagneticButton>
              <Link
                href="#features"
                className="inline-flex items-center gap-2 px-6 py-4 text-muted-foreground hover:text-foreground transition-colors"
              >
                Learn more
                <motion.svg
                  className="w-4 h-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  animate={{ y: [0, 4, 0] }}
                  transition={{ duration: 1.5, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </motion.svg>
              </Link>
            </motion.div>
          </motion.div>

          {/* Preview card stack with 3D hover */}
          <ScrollReveal delay={0.4}>
            <div className="relative mt-24 max-w-3xl mx-auto">
              <HoverCard3D intensity={5}>
                {/* Stacked paper sheets behind */}
                <div className="absolute -inset-4 z-0">
                  <div className="absolute inset-0 bg-paper-alt rounded-sm shadow-md transform rotate-2 translate-x-4 translate-y-4" />
                  <div className="absolute inset-0 bg-sand/50 rounded-sm shadow-sm transform -rotate-1 translate-x-2 translate-y-2" />
                </div>

                {/* Main preview card */}
                <div className="relative z-10 paper-card-elevated p-8 rounded-sm">
                  <div className="flex items-start gap-6">
                    {/* Album art placeholder */}
                    <div className="relative w-32 h-32 flex-shrink-0">
                      <div className="absolute inset-0 bg-muted rounded-sm transform rotate-3" />
                      <div className="absolute inset-0 bg-paper-alt rounded-sm transform -rotate-2 shadow-md" />
                      <div className="relative w-full h-full bg-gradient-to-br from-sage/30 to-sand rounded-sm overflow-hidden">
                        <div className="absolute inset-0 flex items-center justify-center">
                          <svg className="w-10 h-10 text-sage" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z" />
                          </svg>
                        </div>
                      </div>
                    </div>

                    {/* Track info */}
                    <div className="flex-1">
                      <div className="text-xs text-muted-foreground uppercase tracking-wider mb-2">Now Playing</div>
                      <h3 className="text-xl font-semibold text-foreground mb-1">Midnight City</h3>
                      <p className="text-muted-foreground mb-4">M83 — Hurry Up, We're Dreaming</p>

                      {/* Animated progress bar */}
                      <div className="relative h-1 bg-border rounded-full overflow-hidden">
                        <motion.div
                          className="absolute inset-y-0 left-0 bg-sage rounded-full"
                          initial={{ width: "0%" }}
                          animate={{ width: "66%" }}
                          transition={{ duration: 2, delay: 1, ease: "easeOut" }}
                        />
                      </div>
                      <div className="flex justify-between text-xs text-muted-foreground mt-1">
                        <span>2:34</span>
                        <span>4:03</span>
                      </div>
                    </div>
                  </div>

                  {/* AI Recommendation tag */}
                  <motion.div
                    className="absolute -top-3 -right-3 px-3 py-1 bg-sage text-accent-foreground text-xs font-medium rounded-sm shadow-md transform rotate-3"
                    initial={{ scale: 0, rotate: 10 }}
                    animate={{ scale: 1, rotate: 3 }}
                    transition={{ duration: 0.4, delay: 1.5, type: "spring" }}
                  >
                    +12 similar found
                  </motion.div>
                </div>
              </HoverCard3D>
            </div>
          </ScrollReveal>
        </div>
      </main>

      {/* Features Section */}
      <section id="features" className="relative py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal>
            <div className="text-center mb-20">
              <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-foreground mb-4">How it works</h2>
              <p className="text-lg text-muted-foreground max-w-xl mx-auto">
                Your personal music curator, powered by machine learning.
              </p>
            </div>
          </ScrollReveal>

          {/* Feature cards - staggered layout */}
          <div className="grid md:grid-cols-3 gap-6 relative">
            {features.map((feature, index) => (
              <ScrollReveal
                key={index}
                delay={index * 0.15}
                direction={index === 1 ? "up" : index === 0 ? "left" : "right"}
              >
                <div
                  onMouseEnter={() => setHoveredFeature(index)}
                  onMouseLeave={() => setHoveredFeature(null)}
                  className="relative"
                  style={{
                    transform: `rotate(${feature.rotation}deg)`,
                    marginTop: index === 1 ? "2rem" : "0",
                  }}
                >
                  <HoverCard3D intensity={8}>
                    <div
                      className={`paper-card p-8 transition-all duration-300 ${
                        hoveredFeature === index ? "shadow-xl" : ""
                      }`}
                    >
                      <div className="w-10 h-10 bg-sage-light/50 rounded-sm flex items-center justify-center mb-6">
                        <span className="text-sage font-bold">{String(index + 1).padStart(2, "0")}</span>
                      </div>
                      <h3 className="text-xl font-semibold text-foreground mb-3">{feature.title}</h3>
                      <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
                    </div>
                  </HoverCard3D>

                  {/* Paper clip decoration */}
                  <div className="absolute -top-2 left-8 w-4 h-8 border-2 border-ink-light/30 rounded-full" />
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section with animated counters */}
      <section className="relative py-24 px-6 bg-paper-alt/50">
        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            {[
              { value: 2400000, suffix: "+", label: "Songs analyzed" },
              { value: 89, suffix: "%", label: "Match accuracy" },
              { value: 50000, suffix: "+", label: "Playlists enhanced" },
            ].map((stat, index) => (
              <ScrollReveal key={index} delay={index * 0.1}>
                <div className="paper-card p-8">
                  <div className="text-4xl font-bold text-foreground mb-2">
                    <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                  </div>
                  <div className="text-sm text-muted-foreground uppercase tracking-wider">{stat.label}</div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-32 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <ScrollReveal>
            {/* Stacked papers effect */}
            <div className="relative inline-block mb-8">
              <ParallaxLayer speed={0.15} direction="up">
                <div className="absolute inset-0 bg-sand/60 rounded-sm transform rotate-2 scale-105" />
              </ParallaxLayer>
              <div className="absolute inset-0 bg-paper-alt rounded-sm transform -rotate-1 scale-102" />
              <HoverCard3D intensity={5}>
                <div className="relative paper-card-elevated px-12 py-10">
                  <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground mb-4">
                    Ready to discover your next favorite song?
                  </h2>
                  <p className="text-lg text-muted-foreground mb-8">
                    Connect your Spotify account and let dump do the rest.
                  </p>
                  <MagneticButton strength={0.2}>
                    <Link
                      href="/dashboard"
                      className="inline-flex items-center gap-3 px-8 py-4 bg-foreground text-background font-medium rounded-sm hover:bg-foreground/90 transition-all duration-300 hover:shadow-lg"
                    >
                      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z" />
                      </svg>
                      Get Started Free
                    </Link>
                  </MagneticButton>
                </div>
              </HoverCard3D>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-12 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="text-xl font-bold tracking-tight text-foreground">dump</span>
            <span className="text-muted-foreground text-sm">© 2025</span>
          </div>
          <div className="flex items-center gap-6 text-sm text-muted-foreground">
            <Link href="#" className="hover:text-foreground transition-colors">
              Privacy
            </Link>
            <Link href="#" className="hover:text-foreground transition-colors">
              Terms
            </Link>
            <Link href="#" className="hover:text-foreground transition-colors">
              Contact
            </Link>
          </div>
        </div>
      </footer>
    </div>
  )
}
