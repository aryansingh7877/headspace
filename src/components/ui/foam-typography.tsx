"use client"

import React, { useState, useRef } from "react"
import { motion } from "framer-motion"
import { Sparkles, ZoomIn, Eye } from "lucide-react"

interface FoamTypographyProps {
  className?: string
}

export default function FoamTypography({ className = "" }: FoamTypographyProps) {
  const [zoomPos, setZoomPos] = useState<{ x: number; y: number } | null>(null)
  const containerRef = useRef<HTMLDivElement>(null)

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return
    const rect = containerRef.current.getBoundingClientRect()
    const x = ((e.clientX - rect.left) / rect.width) * 100
    const y = ((e.clientY - rect.top) / rect.height) * 100
    setZoomPos({ x, y })
  }

  const handleMouseLeave = () => {
    setZoomPos(null)
  }

  return (
    <div
      className={`relative w-full overflow-hidden rounded-3xl bg-[#A8F0DF] p-6 sm:p-10 md:p-14 border border-[#080C0A]/10 shadow-[0_24px_60px_rgba(6,42,36,0.12)] selection:bg-[#080C0A] selection:text-[#A8F0DF] ${className}`}
    >
      {/* Background Studio Lighting Vignette */}
      <div
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background:
            "radial-gradient(ellipse 75% 60% at 50% 50%, rgba(255, 255, 255, 0.4) 0%, rgba(168, 240, 223, 0) 70%, rgba(88, 200, 175, 0.25) 100%)",
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-6xl mx-auto flex flex-col items-center text-center">
        {/* Header Eyebrow */}
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#080C0A]/5 border border-[#080C0A]/10 mb-4">
          <Sparkles className="w-3.5 h-3.5 text-[#062A24]" />
          <span className="text-[11px] font-mono font-bold tracking-[0.22em] uppercase text-[#062A24]">
            ACOUSTIC FOAM TYPOGRAPHY TREATMENT
          </span>
        </div>

        {/* Master Display Container with Interactive Loupe */}
        <div
          ref={containerRef}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          className="relative w-full rounded-2xl overflow-hidden cursor-crosshair group shadow-xl border border-[#080C0A]/10 bg-[#A8F0DF]"
        >
          {/* 4K Rendered Foam Typography */}
          <img
            src="/headspace_foam_typography_4k.jpg"
            alt="HEADSPACE Typography constructed from acoustic microphone foam windscreen"
            className="w-full h-auto object-cover select-none pointer-events-none block filter contrast-[1.02]"
            loading="eager"
          />

          {/* Interactive Foam Texture Loupe on Hover */}
          {zoomPos && (
            <div
              className="pointer-events-none absolute w-48 h-48 sm:w-56 sm:h-56 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white/80 shadow-[0_20px_50px_rgba(0,0,0,0.35)] overflow-hidden z-30"
              style={{
                left: `${zoomPos.x}%`,
                top: `${zoomPos.y}%`,
                backgroundImage: "url('/headspace_foam_typography_4k.jpg')",
                backgroundPosition: `${zoomPos.x}% ${zoomPos.y}%`,
                backgroundSize: "400%",
                boxShadow: "0 0 0 1px rgba(0,0,0,0.15), inset 0 0 20px rgba(0,0,0,0.25)",
              }}
            >
              <div className="absolute bottom-2 left-1/2 -translate-x-1/2 bg-[#080C0A]/80 backdrop-blur-md px-2.5 py-0.5 rounded-full text-[9px] font-mono text-[#A8F0DF] uppercase tracking-wider">
                MACRO CELL PORES
              </div>
            </div>
          )}

          {/* Hover instruction hint */}
          <div className="absolute bottom-3 right-3 hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#080C0A]/70 backdrop-blur-md text-[11px] font-mono text-white/80 pointer-events-none">
            <ZoomIn className="w-3.5 h-3.5 text-[#58E8C5]" />
            <span>Hover to inspect foam micro-pores</span>
          </div>
        </div>

        {/* Design Specifications Info Bar */}
        <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 w-full max-w-4xl text-left">
          <div className="p-3 sm:p-4 rounded-xl bg-white/60 border border-[#080C0A]/5 backdrop-blur-sm">
            <p className="text-[10px] font-mono uppercase tracking-wider text-[#080C0A]/60">MATERIAL</p>
            <p className="text-xs sm:text-sm font-bold text-[#080C0A] mt-0.5">Open-Cell Windscreen</p>
          </div>
          <div className="p-3 sm:p-4 rounded-xl bg-white/60 border border-[#080C0A]/5 backdrop-blur-sm">
            <p className="text-[10px] font-mono uppercase tracking-wider text-[#080C0A]/60">FINISH</p>
            <p className="text-xs sm:text-sm font-bold text-[#080C0A] mt-0.5">Matte Charcoal Black</p>
          </div>
          <div className="p-3 sm:p-4 rounded-xl bg-white/60 border border-[#080C0A]/5 backdrop-blur-sm">
            <p className="text-[10px] font-mono uppercase tracking-wider text-[#080C0A]/60">BACKDROP</p>
            <p className="text-xs sm:text-sm font-bold text-[#080C0A] mt-0.5">#A8F0DF Mint Studio</p>
          </div>
          <div className="p-3 sm:p-4 rounded-xl bg-white/60 border border-[#080C0A]/5 backdrop-blur-sm">
            <p className="text-[10px] font-mono uppercase tracking-wider text-[#080C0A]/60">LIGHTING</p>
            <p className="text-xs sm:text-sm font-bold text-[#080C0A] mt-0.5">Directional + Ambient</p>
          </div>
        </div>
      </div>
    </div>
  )
}
