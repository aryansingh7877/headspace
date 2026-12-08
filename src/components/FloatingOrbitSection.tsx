"use client"

import React, { Suspense, lazy, useEffect, useRef, useState } from "react"
import { ArrowRight } from "lucide-react"

const StudentNominationModal = lazy(
  () => import("@/components/StudentNominationModal")
)

const preloadNomination = () => {
  import("@/components/StudentNominationModal").catch(() => {})
  const img = new Image()
  img.src = "/optimized/bmsit-letterhead.webp"
}

interface OrbitPhoto {
  id: string
  src: string
  alt: string
  tilt: number
}

// Ring 1 (Inner Solar Orbit): 5 equally spaced real club photos (72° apart)
const INNER_ORBIT_PHOTOS: OrbitPhoto[] = [
  { id: "inner-1", src: "/optimized/hs11.webp", alt: "HEADSPACE Club community moment", tilt: -4 },
  { id: "inner-2", src: "/optimized/hs12.webp", alt: "HEADSPACE student meetup", tilt: 5 },
  { id: "inner-3", src: "/optimized/hs13.webp", alt: "HEADSPACE campus gathering", tilt: -5 },
  { id: "inner-4", src: "/optimized/hs14.webp", alt: "HEADSPACE interactive session", tilt: 4 },
  { id: "inner-5", src: "/optimized/hs15.webp", alt: "HEADSPACE club celebration", tilt: -4 },
]

// Ring 2 (Middle Solar Orbit): 7 equally spaced real club photos (~51.4° apart)
const MIDDLE_ORBIT_PHOTOS: OrbitPhoto[] = [
  { id: "mid-1", src: "/optimized/hs16.webp", alt: "HEADSPACE event memories", tilt: 5 },
  { id: "mid-2", src: "/optimized/hs_3.webp", alt: "HEADSPACE interactive club session", tilt: -5 },
  { id: "mid-3", src: "/optimized/hs_4.webp", alt: "HEADSPACE workshop discussion", tilt: 4 },
  { id: "mid-4", src: "/optimized/hs_campus_10s.webp", alt: "HEADSPACE interactive campus game moment", tilt: -6 },
  { id: "mid-5", src: "/optimized/hs8.webp", alt: "HEADSPACE team creative collaboration", tilt: 5 },
  { id: "mid-6", src: "/optimized/hs9.webp", alt: "HEADSPACE student dialogue", tilt: -4 },
  { id: "mid-7", src: "/optimized/hs10.webp", alt: "HEADSPACE community activity", tilt: 4 },
]

// Ring 3 (Outer Solar Orbit): 9 equally spaced real club photos (40° apart)
const OUTER_ORBIT_PHOTOS: OrbitPhoto[] = [
  { id: "outer-1", src: "/optimized/headspace-team.webp", alt: "HEADSPACE Club team portrait", tilt: -5 },
  { id: "outer-2", src: "/optimized/hs_1.webp", alt: "HEADSPACE campus event gathering", tilt: 5 },
  { id: "outer-3", src: "/optimized/hs_2.webp", alt: "HEADSPACE club audience", tilt: -4 },
  { id: "outer-4", src: "/optimized/hs_6.webp", alt: "HEADSPACE students collaborating on stage", tilt: 6 },
  { id: "outer-5", src: "/optimized/hs_7.webp", alt: "HEADSPACE creative session", tilt: -5 },
  { id: "outer-6", src: "/optimized/hs_moment_clip1.webp", alt: "HEADSPACE live campus moment", tilt: 4 },
  { id: "outer-7", src: "/optimized/hs_moment_clip3.webp", alt: "HEADSPACE candid crowd energy", tilt: -6 },
  { id: "outer-8", src: "/optimized/rahul_award.webp", alt: "HEADSPACE achievement and recognition", tilt: 5 },
  { id: "outer-9", src: "/rahul_winnig.jpeg", alt: "HEADSPACE award moment", tilt: -4 },
]

interface OrbitMetrics {
  rx1: number
  ry1: number
  rx2: number
  ry2: number
  rx3: number
  ry3: number
  scale: number
}

function computeOrbitMetrics(stageW: number, stageH: number): OrbitMetrics {
  const halfW = stageW * 0.5
  const halfH = stageH * 0.5

  if (stageW < 640) {
    return {
      rx1: Math.min(halfW * 0.74, 146),
      ry1: Math.min(halfH * 0.42, 134),
      rx2: Math.min(halfW * 0.84, 176),
      ry2: Math.min(halfH * 0.64, 212),
      rx3: Math.min(halfW * 0.9, 198),
      ry3: Math.min(halfH * 0.84, 276),
      scale: 0.48,
    }
  }

  if (stageW < 1024) {
    return {
      rx1: Math.min(halfW * 0.38, 198),
      ry1: Math.min(halfH * 0.34, 150),
      rx2: Math.min(halfW * 0.64, 336),
      ry2: Math.min(halfH * 0.6, 264),
      rx3: Math.min(halfW * 0.88, 468),
      ry3: Math.min(halfH * 0.84, 372),
      scale: 0.8,
    }
  }

  return {
    rx1: Math.min(halfW * 0.35, 250),
    ry1: Math.min(halfH * 0.34, 176),
    rx2: Math.min(halfW * 0.61, 435),
    ry2: Math.min(halfH * 0.59, 306),
    rx3: Math.min(halfW * 0.86, 625),
    ry3: Math.min(halfH * 0.84, 438),
    scale: 1,
  }
}

export default function FloatingOrbitSection() {
  const sectionRef = useRef<HTMLElement | null>(null)
  const innerCardRefs = useRef<(HTMLDivElement | null)[]>([])
  const middleCardRefs = useRef<(HTMLDivElement | null)[]>([])
  const outerCardRefs = useRef<(HTMLDivElement | null)[]>([])
  const [isNominationOpen, setIsNominationOpen] = useState(false)
  const pausedByModalRef = useRef(false)

  useEffect(() => {
    pausedByModalRef.current = isNominationOpen
  }, [isNominationOpen])

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches

    let rafId = 0
    let isVisible = true
    let startTime = performance.now()
    let pausedElapsed = 0

    let metrics = computeOrbitMetrics(section.clientWidth, section.clientHeight)

    const updateSize = () => {
      metrics = computeOrbitMetrics(section.clientWidth, section.clientHeight)
    }

    const resizeObserver = new ResizeObserver(updateSize)
    resizeObserver.observe(section)

    const intersectionObserver = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          isVisible = true
          startTime = performance.now() - pausedElapsed * 1000
          if (!rafId && !prefersReduced) {
            rafId = requestAnimationFrame(tick)
          }
        } else {
          isVisible = false
          if (rafId) {
            cancelAnimationFrame(rafId)
            rafId = 0
          }
        }
      },
      { threshold: 0.02 }
    )
    intersectionObserver.observe(section)

    // 3-ring solar-system angular speeds (rad/s):
    // Inner clockwise -> Middle counter-clockwise -> Outer clockwise (slowest)
    const INNER_SPEED = 0.14
    const MIDDLE_SPEED = -0.095
    const OUTER_SPEED = 0.062

    const renderFrame = (elapsedSec: number) => {
      const { rx1, ry1, rx2, ry2, rx3, ry3, scale } = metrics

      // Ring 1 — Inner Orbit (5 equally spaced photos)
      const innerCount = INNER_ORBIT_PHOTOS.length
      for (let i = 0; i < innerCount; i++) {
        const el = innerCardRefs.current[i]
        if (!el) continue
        const photo = INNER_ORBIT_PHOTOS[i]
        const angle = (i / innerCount) * Math.PI * 2 + elapsedSec * INNER_SPEED
        const x = Math.cos(angle) * rx1
        const y = Math.sin(angle) * ry1
        const sway = photo.tilt + Math.sin(elapsedSec * 0.8 + i) * 2
        el.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0) translate(-50%, -50%) rotate(${sway.toFixed(2)}deg) scale(${scale.toFixed(3)})`
      }

      // Ring 2 — Middle Orbit (7 equally spaced photos)
      const middleCount = MIDDLE_ORBIT_PHOTOS.length
      for (let i = 0; i < middleCount; i++) {
        const el = middleCardRefs.current[i]
        if (!el) continue
        const photo = MIDDLE_ORBIT_PHOTOS[i]
        const angle = (i / middleCount) * Math.PI * 2 + 0.35 + elapsedSec * MIDDLE_SPEED
        const x = Math.cos(angle) * rx2
        const y = Math.sin(angle) * ry2
        const sway = photo.tilt + Math.cos(elapsedSec * 0.65 + i) * 2
        el.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0) translate(-50%, -50%) rotate(${sway.toFixed(2)}deg) scale(${scale.toFixed(3)})`
      }

      // Ring 3 — Outer Orbit (9 equally spaced photos)
      const outerCount = OUTER_ORBIT_PHOTOS.length
      for (let i = 0; i < outerCount; i++) {
        const el = outerCardRefs.current[i]
        if (!el) continue
        const photo = OUTER_ORBIT_PHOTOS[i]
        const angle = (i / outerCount) * Math.PI * 2 + 0.18 + elapsedSec * OUTER_SPEED
        const x = Math.cos(angle) * rx3
        const y = Math.sin(angle) * ry3
        const sway = photo.tilt + Math.sin(elapsedSec * 0.5 + i) * 1.8
        el.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0) translate(-50%, -50%) rotate(${sway.toFixed(2)}deg) scale(${scale.toFixed(3)})`
      }
    }

    const tick = (now: number) => {
      if (!isVisible) return
      if (!pausedByModalRef.current) {
        const elapsedSec = (now - startTime) / 1000
        pausedElapsed = elapsedSec
        renderFrame(elapsedSec)
      } else {
        startTime = now - pausedElapsed * 1000
      }
      rafId = requestAnimationFrame(tick)
    }

    renderFrame(0)
    if (!prefersReduced) {
      rafId = requestAnimationFrame(tick)
    }

    return () => {
      if (rafId) cancelAnimationFrame(rafId)
      resizeObserver.disconnect()
      intersectionObserver.disconnect()
    }
  }, [])

  return (
    <section
      ref={sectionRef}
      id="join-orbit"
      aria-label="Join Headspace Club"
      className="relative w-full h-[600px] sm:h-[840px] lg:h-[980px] overflow-hidden select-none flex items-center justify-center font-manrope text-[#080C0A]"
      style={{
        background:
          "linear-gradient(180deg, #F6F2EA 0%, #f3efe6 14%, #efeae0 50%, #f3efe6 86%, #F6F2EA 100%)",
      }}
    >
      {/* Soft feathered Headspace mint ambient glow in the center */}
      <div
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background:
            "radial-gradient(ellipse 56% 48% at 50% 50%, rgba(88, 232, 197, 0.28) 0%, rgba(88, 232, 197, 0.08) 52%, transparent 80%)",
          maskImage:
            "linear-gradient(to bottom, transparent 0%, black 16%, black 84%, transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(to bottom, transparent 0%, black 16%, black 84%, transparent 100%)",
        }}
        aria-hidden="true"
      />

      {/* ========================================================================= */}
      {/* RING 3 — OUTER SOLAR ORBIT (9 EQUALLY SPACED PHOTOS)                      */}
      {/* ========================================================================= */}
      <div className="absolute inset-0 z-10 pointer-events-none" aria-hidden="true">
        {OUTER_ORBIT_PHOTOS.map((photo, index) => (
          <div
            key={photo.id}
            ref={(el) => {
              outerCardRefs.current[index] = el
            }}
            className="absolute left-1/2 top-1/2 w-[120px] h-[120px] sm:w-[130px] sm:h-[130px] rounded-xl overflow-hidden shadow-[0_14px_34px_rgba(6,42,36,0.16)] will-change-transform opacity-90"
          >
            <img
              src={photo.src}
              alt={photo.alt}
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover"
            />
          </div>
        ))}
      </div>

      {/* ========================================================================= */}
      {/* RING 2 — MIDDLE SOLAR ORBIT (7 EQUALLY SPACED PHOTOS)                     */}
      {/* ========================================================================= */}
      <div className="absolute inset-0 z-[15] pointer-events-none" aria-hidden="true">
        {MIDDLE_ORBIT_PHOTOS.map((photo, index) => (
          <div
            key={photo.id}
            ref={(el) => {
              middleCardRefs.current[index] = el
            }}
            className="absolute left-1/2 top-1/2 w-[112px] h-[112px] sm:w-[120px] sm:h-[120px] rounded-xl overflow-hidden shadow-[0_16px_38px_rgba(6,42,36,0.18)] will-change-transform opacity-95"
          >
            <img
              src={photo.src}
              alt={photo.alt}
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover"
            />
          </div>
        ))}
      </div>

      {/* ========================================================================= */}
      {/* RING 1 — INNER SOLAR ORBIT (5 EQUALLY SPACED PHOTOS)                      */}
      {/* ========================================================================= */}
      <div className="absolute inset-0 z-20 pointer-events-none" aria-hidden="true">
        {INNER_ORBIT_PHOTOS.map((photo, index) => (
          <div
            key={photo.id}
            ref={(el) => {
              innerCardRefs.current[index] = el
            }}
            className="absolute left-1/2 top-1/2 w-[100px] h-[100px] sm:w-[108px] sm:h-[108px] rounded-xl overflow-hidden shadow-[0_18px_40px_rgba(6,42,36,0.2)] will-change-transform"
          >
            <img
              src={photo.src}
              alt={photo.alt}
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover"
            />
          </div>
        ))}
      </div>

      {/* ========================================================================= */}
      {/* CENTRAL SUN / CTA BUTTON — PRIMARY VISUAL FOCUS                           */}
      {/* ========================================================================= */}
      <div className="relative z-30 flex items-center justify-center px-4">
        <div
          className="pointer-events-none absolute w-56 h-24 sm:w-72 sm:h-28 rounded-full bg-[#58E8C5]/30 blur-2xl"
          aria-hidden="true"
        />

        <button
          type="button"
          onPointerEnter={preloadNomination}
          onTouchStart={preloadNomination}
          onFocus={preloadNomination}
          onClick={() => setIsNominationOpen(true)}
          className="group relative inline-flex items-center gap-2 sm:gap-4 rounded-full bg-[#080C0A] hover:bg-[#062A24] border border-[#062A24]/20 pl-1.5 pr-4 sm:pl-3 sm:pr-9 py-1.5 sm:py-3 shadow-[0_20px_50px_rgba(6,42,36,0.28),0_0_0_6px_rgba(88,232,197,0.16)] hover:shadow-[0_24px_60px_rgba(6,42,36,0.34),0_0_0_8px_rgba(88,232,197,0.28)] transition-all duration-300 hover:scale-[1.04] active:scale-[0.98] cursor-pointer"
        >
          <span className="flex items-center justify-center w-8 h-8 sm:w-12 sm:h-12 rounded-full bg-[#58E8C5] text-[#080C0A] shadow-[0_0_18px_rgba(88,232,197,0.55)] transition-transform duration-300 group-hover:scale-105">
            <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 stroke-[2.4] transition-transform duration-300 group-hover:translate-x-0.5" />
          </span>

          <span className="text-[11px] sm:text-base md:text-[17px] font-extrabold tracking-[0.09em] sm:tracking-[0.12em] uppercase text-white whitespace-nowrap">
            JOIN HEADSPACE
          </span>
        </button>
      </div>

      {/* Seamless Top & Bottom Edge Feathers blending invisibly into #F6F2EA neighbors */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-20 sm:h-28 z-[25]"
        style={{
          background:
            "linear-gradient(180deg, #F6F2EA 0%, rgba(246,242,234,0.75) 38%, rgba(246,242,234,0) 100%)",
        }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-20 sm:h-28 z-[25]"
        style={{
          background:
            "linear-gradient(0deg, #F6F2EA 0%, rgba(246,242,234,0.75) 38%, rgba(246,242,234,0) 100%)",
        }}
        aria-hidden="true"
      />

      {/* Opens Official Student Nomination Form when clicked */}
      {isNominationOpen && (
        <Suspense fallback={null}>
          <StudentNominationModal
            open={isNominationOpen}
            onClose={() => setIsNominationOpen(false)}
          />
        </Suspense>
      )}
    </section>
  )
}
