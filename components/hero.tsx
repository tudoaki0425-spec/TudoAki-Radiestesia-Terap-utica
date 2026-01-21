"use client"

import { ChevronDown } from "lucide-react"

export function Hero() {
  return (
    <section id="inicio" className="relative min-h-screen flex items-start justify-center overflow-hidden pt-32">
      {/* Video Background */}
      <video autoPlay muted loop playsInline className="absolute inset-0 w-full h-full object-cover z-0">
        <source
          src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Free%20Universe%20Stars%20Video%20Gif%20Animated%20Zoom%20Virtual%20Background%20%2817%29-BOBgm2ftq8NA597v71WTtjzxxP78dh.mp4"
          type="video/mp4"
        />
      </video>

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-transparent to-background z-10" />

      {/* Empty content - text moved to header */}
      <div className="relative z-20 text-center px-6 max-w-4xl mx-auto" />

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 animate-bounce">
        <a href="#sobre" aria-label="Rolar para baixo">
          <ChevronDown className="w-8 h-8 text-muted-foreground" />
        </a>
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-1/4 left-10 w-32 h-32 bg-primary/10 rounded-full blur-3xl animate-pulse-glow" />
      <div className="absolute bottom-1/4 right-10 w-40 h-40 bg-secondary/10 rounded-full blur-3xl animate-pulse-glow" />
    </section>
  )
}
