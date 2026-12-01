"use client"

import React, { useState, useRef, useEffect } from "react"
import { gsap } from "gsap"
import {
  ArrowRight,
  ArrowUpRight,
  Radio,
  X,
  Users,
  ArrowLeftRight,
  Lightbulb,
  Sparkles,
  BookOpen,
  Award,
  Mic,
  MessageCircle,
} from "lucide-react"

// ============================================================================
// DATA DEFINITIONS & ASSET MAPPING
// ============================================================================

interface ShowcaseItem {
  title: string
  subtitle?: string
  image: string
  url?: string
  objectPosition?: string
  icon: "users" | "exchange" | "lightbulb" | "sparkles" | "book" | "award" | "mic" | "radio" | "chat"
}

interface EventCardConfig {
  id: number
  title: string
  poster: string
  posterBg: string
  posterFit: "object-cover" | "object-contain"
  accent: "emerald" | "violet" | "mint"
  items: ShowcaseItem[]
}

const EVENT_CARDS: EventCardConfig[] = [
  {
    id: 0,
    title: "TECHRACHNA",
    poster: "/TECHRACHNA_HS.jpeg",
    posterBg: "bg-[#050b0a]",
    posterFit: "object-cover",
    accent: "emerald",
    items: [
      {
        title: "Symbiosis: Human Ingenuity & AI",
        subtitle: "Harish T. · AI & HUMANITY",
        url: "https://www.linkedin.com/pulse/symbiosis-where-human-ingenuity-meets-artificial-intelligence-m-qe7pc/",
        image: "/harish_article.jpg",
        objectPosition: "center 15%",
        icon: "sparkles",
      },
      {
        title: "Beyond Layoffs & AI in 2026",
        subtitle: "Tanmay · TECH CAREERS",
        url: "https://www.linkedin.com/pulse/beyond-layoffs-ai-whats-really-happening-tech-jobs-2026-harish-t-vi2jc/",
        image: "/tanmay_article.jpg",
        objectPosition: "center center",
        icon: "book",
      },
      {
        title: "Ethics of AI & Tech Burnout",
        subtitle: "Rahul Jangir · TECH ETHICS",
        url: "https://www.linkedin.com/pulse/ethics-al-tech-burnout-we-building-smart-systems-unhealty-jangir-mcczc/",
        image: "/rahul_award.jpg",
        objectPosition: "center 30%",
        icon: "award",
      },
    ],
  },
  {
    id: 1,
    title: "WRONG TURN",
    poster: "/WRONG_TURN.jpeg",
    posterBg: "bg-white",
    posterFit: "object-cover",
    accent: "violet",
    items: [
      {
        title: "Candid Reactions & Crowd Energy",
        subtitle: "WRONG TURN · CAMPUS MOMENTS",
        image: "/hs_moment_clip3.jpg",
        objectPosition: "center 20%",
        icon: "users",
      },
      {
        title: "Unscripted Campus Exchanges",
        subtitle: "WRONG TURN · LIVE DIALOGUE",
        image: "/hs_campus_10s.jpg",
        objectPosition: "center 25%",
        icon: "exchange",
      },
      {
        title: "Open Stage & Spontaneous Ideas",
        subtitle: "WRONG TURN · COMMUNITY STAGE",
        image: "/hs8.jpeg",
        objectPosition: "center 60%",
        icon: "lightbulb",
      },
    ],
  },
  {
    id: 2,
    title: "HEADSPACE PODCAST",
    poster: "/PODCAST_HS.jpeg",
    posterBg: "bg-[#06181a]",
    posterFit: "object-cover",
    accent: "mint",
    items: [
      {
        title: "In-Studio Guest Discourse",
        subtitle: "STUDIO A · REC",
        image: "/hs_2.jpeg",
        objectPosition: "center 40%",
        icon: "mic",
      },
      {
        title: "Behind The Microphone & Console",
        subtitle: "SESSION 02 · AUDIO",
        image: "/hs_3.jpeg",
        objectPosition: "center 55%",
        icon: "radio",
      },
      {
        title: "Stories That Spark Meaningful Change",
        subtitle: "COMMUNITY DIALOGUE",
        image: "/hs10.jpeg",
        objectPosition: "center 45%",
        icon: "chat",
      },
    ],
  },
]

const ACCENT_STYLES = {
  emerald: {
    dot: "bg-[#22C55E] shadow-[0_0_10px_rgba(34,197,94,0.85)]",
    posterRim:
      "ring-[2.5px] ring-[#22C55E]/80 shadow-[0_0_26px_rgba(34,197,94,0.42),0_18px_38px_rgba(16,185,129,0.22)]",
    posterRimActive:
      "ring-[3px] ring-[#22C55E] shadow-[0_0_36px_rgba(34,197,94,0.6),0_22px_48px_rgba(16,185,129,0.3)]",
    shellActive:
      "border-[#22C55E]/60 shadow-[0_24px_56px_rgba(34,197,94,0.22),0_8px_20px_rgba(15,23,42,0.06)] -translate-y-1.5",
    shellIdle:
      "border-white/90 shadow-[0_18px_42px_rgba(16,185,129,0.12),0_6px_16px_rgba(15,23,42,0.05)] hover:-translate-y-1.5",
    arrowActive: "bg-[#059669] text-white shadow-[0_0_16px_rgba(16,185,129,0.5)]",
    bottomCardGlow:
      "hover:border-[#22C55E]/60 shadow-[0_14px_38px_rgba(16,185,129,0.13),0_4px_12px_rgba(15,23,42,0.05)] hover:shadow-[0_20px_48px_rgba(34,197,94,0.22)]",
  },
  violet: {
    dot: "bg-[#8B5CF6] shadow-[0_0_10px_rgba(139,92,246,0.9)]",
    posterRim:
      "ring-[2.5px] ring-[#9333EA]/75 shadow-[0_0_26px_rgba(147,51,234,0.38),0_18px_38px_rgba(124,58,237,0.2)]",
    posterRimActive:
      "ring-[3px] ring-[#9333EA] shadow-[0_0_38px_rgba(147,51,234,0.58),0_22px_48px_rgba(124,58,237,0.28)]",
    shellActive:
      "border-[#A855F7]/65 shadow-[0_24px_56px_rgba(147,51,234,0.22),0_8px_20px_rgba(15,23,42,0.06)] -translate-y-1.5",
    shellIdle:
      "border-white/90 shadow-[0_18px_42px_rgba(139,92,246,0.12),0_6px_16px_rgba(15,23,42,0.05)] hover:-translate-y-1.5",
    arrowActive: "bg-[#7C3AED] text-white shadow-[0_0_16px_rgba(139,92,246,0.55)]",
    bottomCardGlow:
      "hover:border-[#8B5CF6]/60 shadow-[0_14px_38px_rgba(16,185,129,0.12),0_4px_14px_rgba(124,58,237,0.08)] hover:shadow-[0_20px_48px_rgba(139,92,246,0.22)]",
  },
  mint: {
    dot: "bg-[#10B981] shadow-[0_0_10px_rgba(16,185,129,0.9)]",
    posterRim:
      "ring-[2.5px] ring-[#34D399]/80 shadow-[0_0_26px_rgba(16,185,129,0.4),0_18px_38px_rgba(88,232,197,0.24)]",
    posterRimActive:
      "ring-[3px] ring-[#10B981] shadow-[0_0_36px_rgba(16,185,129,0.58),0_22px_48px_rgba(88,232,197,0.34)]",
    shellActive:
      "border-[#34D399]/70 shadow-[0_24px_56px_rgba(16,185,129,0.22),0_8px_20px_rgba(15,23,42,0.06)] -translate-y-1.5",
    shellIdle:
      "border-white/90 shadow-[0_18px_42px_rgba(88,232,197,0.14),0_6px_16px_rgba(15,23,42,0.05)] hover:-translate-y-1.5",
    arrowActive: "bg-[#0D9488] text-white shadow-[0_0_16px_rgba(88,232,197,0.55)]",
    bottomCardGlow:
      "hover:border-[#34D399]/70 shadow-[0_14px_38px_rgba(88,232,197,0.16),0_4px_12px_rgba(15,23,42,0.05)] hover:shadow-[0_20px_48px_rgba(16,185,129,0.24)]",
  },
}

function MomentIcon({ type }: { type: ShowcaseItem["icon"] }) {
  const cls = "w-4 h-4 sm:w-[18px] sm:h-[18px] text-[#6EE7B7]"
  switch (type) {
    case "users":
      return <Users className={cls} />
    case "exchange":
      return <ArrowLeftRight className={cls} />
    case "lightbulb":
      return <Lightbulb className={cls} />
    case "sparkles":
      return <Sparkles className={cls} />
    case "book":
      return <BookOpen className={cls} />
    case "award":
      return <Award className={cls} />
    case "mic":
      return <Mic className={cls} />
    case "radio":
      return <Radio className={cls} />
    case "chat":
      return <MessageCircle className={cls} />
  }
}

export default function EventsMomentsSection() {
  // Default to WRONG TURN (1) so the 3 candid moment cards are immediately visible below the posters
  const [activeCard, setActiveCard] = useState<number>(1)
  const shelfContentRef = useRef<HTMLDivElement | null>(null)
  const isFirstRender = useRef(true)

  // Lightbox / High-Res Preview Modal State
  const [previewPhoto, setPreviewPhoto] = useState<{
    image: string
    title: string
    subtitle?: string
  } | null>(null)

  // Keyboard shortcut listener to close preview on ESC
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setPreviewPhoto(null)
      }
    }
    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [])

  // Smooth GSAP staggered entrance whenever user switches active event
  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false
      return
    }
    if (shelfContentRef.current) {
      const items = shelfContentRef.current.querySelectorAll(".showcase-card")
      if (items.length > 0) {
        gsap.fromTo(
          items,
          { y: 18, opacity: 0, scale: 0.97 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            stagger: 0.07,
            duration: 0.42,
            ease: "power3.out",
            overwrite: "auto",
          }
        )
      }
    }
  }, [activeCard])

  const activeEvent = EVENT_CARDS[activeCard]
  const activeStyle = ACCENT_STYLES[activeEvent.accent]

  return (
    <section
      id="events"
      className="relative w-full py-16 sm:py-24 lg:py-28 font-manrope text-[#080C0A] overflow-hidden selection:bg-[#101413] selection:text-[#58E8C5]"
      style={{
        background:
          "linear-gradient(180deg, #F5FFFC 0%, #effcf8 26%, #e9fbf5 54%, #effcf8 82%, #F5FFFC 100%)",
      }}
    >
      {/* Luminous Multi-Tone Studio Ambient Glows (Emerald Left/Right + Soft Violet Center) */}
      <div
        className="pointer-events-none absolute -left-24 top-[22%] w-[520px] h-[520px] rounded-full opacity-50 blur-[110px] z-0"
        style={{
          background:
            "radial-gradient(circle, rgba(88, 232, 197, 0.34) 0%, rgba(34, 197, 94, 0.12) 48%, transparent 72%)",
        }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute left-1/2 -translate-x-1/2 top-[26%] w-[460px] h-[460px] rounded-full opacity-40 blur-[120px] z-0"
        style={{
          background:
            "radial-gradient(circle, rgba(168, 85, 247, 0.24) 0%, rgba(139, 92, 246, 0.08) 52%, transparent 75%)",
        }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-24 top-[20%] w-[520px] h-[520px] rounded-full opacity-50 blur-[110px] z-0"
        style={{
          background:
            "radial-gradient(circle, rgba(16, 185, 129, 0.3) 0%, rgba(88, 232, 197, 0.16) 50%, transparent 72%)",
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 md:px-10 lg:px-12">
        {/* ================================================================= */}
        {/* 1. SECTION EDITORIAL HEADER                                        */}
        {/* ================================================================= */}
        <div className="text-left mb-12 sm:mb-16">
          {/* Eyebrow Label */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#062A24]/5 border border-[#062A24]/10 mb-4 backdrop-blur-sm">
            <span className="w-2 h-2 rounded-full bg-[#58E8C5] shadow-[0_0_10px_#58E8C5] animate-pulse" />
            <span className="text-[11px] sm:text-xs font-mono font-bold tracking-[0.2em] uppercase text-[#062A24]">
              BEYOND THE CLASSROOM — HEADSPACE EXPERIENCES
            </span>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              {/* Main Heading */}
              <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-[54px] font-extrabold tracking-[-0.035em] text-[#080C0A] leading-[1.12]">
                Ideas become experiences<span className="text-[#58E8C5]">.</span>
              </h2>

              {/* Supporting Text */}
              <p className="text-sm sm:text-base md:text-lg text-[#080C0A]/75 font-normal leading-relaxed max-w-2xl mt-3 sm:mt-4">
                From creative challenges to unexpected moments and meaningful conversations, here&apos;s what we&apos;ve been building.
              </p>
            </div>

            {/* Decorative Sound Wave & Underline Detail */}
            <div className="flex items-center gap-3 shrink-0 self-start lg:self-end pb-1">
              <div className="flex items-center gap-1 h-7 px-3 py-1 rounded-full bg-[#0c100f] text-white border border-white/10 shadow-sm">
                <span className="text-[10px] font-mono tracking-widest text-[#58E8C5] font-semibold mr-1.5 flex items-center gap-1">
                  <Radio className="w-3 h-3 text-[#58E8C5] animate-pulse" />
                  MOMENTS
                </span>
                {[12, 22, 10, 26, 16, 24, 14, 20, 8].map((h, i) => (
                  <span
                    key={i}
                    className="w-[2.5px] bg-[#58E8C5] rounded-full"
                    style={{
                      height: `${h}px`,
                      animation: `pulse ${0.9 + (i % 3) * 0.3}s ease-in-out infinite alternate`,
                      animationDelay: `${i * 0.08}s`,
                    }}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Animated decorative underline accent */}
          <div className="mt-5 sm:mt-6 w-full h-[1.5px] bg-gradient-to-r from-[#58E8C5] via-[#58E8C5]/50 to-transparent" />
        </div>

        {/* ================================================================= */}
        {/* 2. TOP ROW — THREE GLOWING NEON-RIMMED EVENT POSTER CARDS          */}
        {/* ================================================================= */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-9 items-stretch">
          {EVENT_CARDS.map((card) => {
            const isActive = activeCard === card.id
            const style = ACCENT_STYLES[card.accent]

            return (
              <div
                key={card.id}
                onMouseEnter={() => setActiveCard(card.id)}
                onClick={() => setActiveCard(card.id)}
                className="group relative flex flex-col cursor-pointer"
              >
                {/* Floating Decorative Micro-Accents around poster corners */}
                {card.id === 0 && (
                  <svg
                    viewBox="0 0 36 36"
                    aria-hidden="true"
                    className="pointer-events-none hidden sm:block absolute -left-4 top-10 w-6 h-6 z-20 drop-shadow-[0_6px_12px_rgba(34,197,94,0.45)] transition-transform duration-500 group-hover:-translate-y-1.5 group-hover:rotate-12"
                  >
                    <defs>
                      <linearGradient id="emerald-shard" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#86EFAC" />
                        <stop offset="55%" stopColor="#22C55E" />
                        <stop offset="100%" stopColor="#047857" />
                      </linearGradient>
                    </defs>
                    <polygon points="18,2 33,18 18,34 3,18" fill="url(#emerald-shard)" />
                  </svg>
                )}

                {card.id === 1 && (
                  <svg
                    viewBox="0 0 40 40"
                    aria-hidden="true"
                    className="pointer-events-none hidden sm:block absolute -right-3 -top-3 w-8 h-8 z-20 drop-shadow-[0_6px_14px_rgba(139,92,246,0.55)] transition-transform duration-500 group-hover:scale-110 group-hover:rotate-12"
                  >
                    <defs>
                      <linearGradient id="violet-star" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#E9D5FF" />
                        <stop offset="50%" stopColor="#A855F7" />
                        <stop offset="100%" stopColor="#6D28D9" />
                      </linearGradient>
                    </defs>
                    <path
                      d="M20 2 L24.5 15.5 L38 20 L24.5 24.5 L20 38 L15.5 24.5 L2 20 L15.5 15.5 Z"
                      fill="url(#violet-star)"
                    />
                  </svg>
                )}

                {card.id === 2 && (
                  <svg
                    viewBox="0 0 36 36"
                    aria-hidden="true"
                    className="pointer-events-none hidden sm:block absolute -left-3 top-[46%] w-6 h-8 z-20 drop-shadow-[0_6px_14px_rgba(16,185,129,0.5)] transition-transform duration-500 group-hover:-translate-y-1.5 group-hover:-rotate-6"
                  >
                    <defs>
                      <linearGradient id="mint-prism" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#A7F3D0" />
                        <stop offset="55%" stopColor="#34D399" />
                        <stop offset="100%" stopColor="#059669" />
                      </linearGradient>
                    </defs>
                    <polygon points="18,1 32,14 18,35 4,20" fill="url(#mint-prism)" />
                  </svg>
                )}

                {/* Glassmorphic Card Shell */}
                <div
                  className={`relative flex flex-col rounded-[28px] bg-white/80 backdrop-blur-xl p-2 pb-0 border transition-all duration-500 ${
                    isActive ? style.shellActive : style.shellIdle
                  }`}
                >
                  {/* Neon-Rimmed Full-Bleed Poster Frame */}
                  <div
                    className={`relative aspect-[2/3] w-full rounded-[22px] overflow-hidden ${card.posterBg} transition-all duration-500 ${
                      isActive ? style.posterRimActive : style.posterRim
                    }`}
                  >
                    <img
                      src={card.poster}
                      alt={card.title}
                      loading="lazy"
                      className={`w-full h-full ${card.posterFit} transition-transform duration-700 ease-out group-hover:scale-[1.03]`}
                    />
                    {/* Crisp Glass Top-Edge Specular Reflection */}
                    <div
                      className="pointer-events-none absolute inset-0 rounded-[22px] ring-1 ring-inset ring-white/35 bg-gradient-to-b from-white/20 via-transparent to-transparent"
                      style={{ height: "28%" }}
                      aria-hidden="true"
                    />
                  </div>

                  {/* Frosted Bottom Title Bar with Glowing Dot & Circular Arrow Button */}
                  <div className="px-3.5 sm:px-4 py-3.5 sm:py-4 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span
                        className={`w-2.5 h-2.5 rounded-full shrink-0 ${style.dot}`}
                        aria-hidden="true"
                      />
                      <h3 className="text-[13px] sm:text-sm font-extrabold tracking-[0.04em] text-[#0F172A] truncate">
                        {card.title}
                      </h3>
                    </div>

                    <div
                      className={`w-8 h-8 sm:w-9 sm:h-9 rounded-full shrink-0 flex items-center justify-center transition-all duration-300 ${
                        isActive
                          ? style.arrowActive
                          : "bg-[#111827] text-white group-hover:scale-105"
                      }`}
                    >
                      <ArrowRight
                        className={`w-4 h-4 transition-transform duration-300 ${
                          isActive ? "translate-x-0.5" : "group-hover:translate-x-0.5"
                        }`}
                      />
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {/* ================================================================= */}
        {/* 3. BOTTOM ROW — THREE ALWAYS-VISIBLE GLASSMORPHIC MOMENT CARDS     */}
        {/* Dynamically displays the 3 highlights for the selected event card */}
        {/* ================================================================= */}
        <div
          ref={shelfContentRef}
          className="mt-9 sm:mt-11 grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-7 items-stretch"
        >
          {activeEvent.items.map((item, idx) => {
            const isLink = Boolean(item.url)

            const CardBody = (
              <>
                {/* Subtle Thematic Corner Accents echoing the reference */}
                {idx === 0 && (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none hidden sm:block absolute -left-2.5 bottom-9 w-4 h-12 rounded-full bg-gradient-to-b from-[#6EE7B7] via-[#10B981] to-[#047857] opacity-85 shadow-[0_6px_16px_rgba(16,185,129,0.45)] -rotate-12 z-20"
                  />
                )}
                {idx === 1 && (
                  <svg
                    viewBox="0 0 32 32"
                    aria-hidden="true"
                    className="pointer-events-none hidden sm:block absolute -right-2.5 -top-2.5 w-6 h-6 z-20 drop-shadow-[0_4px_10px_rgba(139,92,246,0.5)]"
                  >
                    <path
                      d="M16 1 L19.5 12.5 L31 16 L19.5 19.5 L16 31 L12.5 19.5 L1 16 L12.5 12.5 Z"
                      fill="#8B5CF6"
                    />
                  </svg>
                )}
                {idx === 2 && (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none hidden sm:flex absolute -right-2.5 -top-3 w-9 h-9 rounded-full bg-gradient-to-br from-[#FDE047] via-[#FACC15] to-[#F59E0B] items-center justify-center shadow-[0_0_22px_rgba(250,204,21,0.65)] z-20"
                  >
                    <Lightbulb className="w-4 h-4 text-[#78350F]" />
                  </div>
                )}

                {/* Rounded Photo Container with Top-Left Glowing Icon Badge */}
                <div className="relative aspect-[16/10] w-full rounded-[18px] overflow-hidden bg-[#062A24] ring-1 ring-black/5">
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    style={{ objectPosition: item.objectPosition || "center" }}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover/item:scale-105"
                  />

                  {/* Top-left Circular Glowing Glass Icon Badge */}
                  <div className="absolute top-3 left-3 z-10 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#064E3B]/80 backdrop-blur-md border border-[#6EE7B7]/55 shadow-[0_0_20px_rgba(52,211,153,0.45)] flex items-center justify-center transition-transform duration-300 group-hover/item:scale-110">
                    <MomentIcon type={item.icon} />
                  </div>

                  {/* Subtle Top Specular Glass Rim */}
                  <div
                    className="pointer-events-none absolute inset-0 rounded-[18px] ring-1 ring-inset ring-white/30"
                    aria-hidden="true"
                  />
                </div>

                {/* Bottom Caption & Circular Dark Arrow Button */}
                <div className="px-2 pt-3.5 pb-1.5 flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <h4 className="text-[15px] sm:text-base font-bold text-[#0F172A] tracking-tight leading-snug truncate group-hover/item:text-[#064E3B] transition-colors">
                      {item.title}
                    </h4>
                    {isLink && item.subtitle && (
                      <p className="text-[11px] font-mono text-[#064E3B]/65 tracking-wide mt-0.5 truncate">
                        {item.subtitle}
                      </p>
                    )}
                  </div>

                  <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-[#111827] text-white shrink-0 flex items-center justify-center shadow-md group-hover/item:bg-[#059669] group-hover/item:scale-105 transition-all duration-300">
                    {isLink ? (
                      <ArrowUpRight className="w-4 h-4 transition-transform group-hover/item:translate-x-0.5 group-hover/item:-translate-y-0.5" />
                    ) : (
                      <ArrowRight className="w-4 h-4 transition-transform group-hover/item:translate-x-0.5" />
                    )}
                  </div>
                </div>
              </>
            )

            const sharedClass = `showcase-card group/item relative flex flex-col justify-between rounded-[24px] bg-white/80 backdrop-blur-xl p-2.5 border border-white/95 transition-all duration-300 hover:-translate-y-1.5 cursor-pointer ${activeStyle.bottomCardGlow}`

            return isLink ? (
              <a
                key={`${activeCard}-${idx}`}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className={sharedClass}
              >
                {CardBody}
              </a>
            ) : (
              <div
                key={`${activeCard}-${idx}`}
                onClick={() =>
                  setPreviewPhoto({
                    image: item.image,
                    title: item.title,
                    subtitle: item.subtitle,
                  })
                }
                className={sharedClass}
              >
                {CardBody}
              </div>
            )
          })}
        </div>
      </div>

      {/* Lightbox / High-Res Preview Modal */}
      {previewPhoto && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-8 bg-black/85 backdrop-blur-md transition-all duration-300 cursor-pointer"
          onClick={() => setPreviewPhoto(null)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="relative max-w-4xl w-full bg-[#0c100f] text-white rounded-2xl overflow-hidden border border-white/15 shadow-2xl cursor-default"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-white/10 bg-[#080C0A]">
              <div>
                <span className="text-[10px] font-mono tracking-widest text-[#58E8C5] uppercase font-bold">
                  {previewPhoto.subtitle || "HEADSPACE CAMPUS ARCHIVE"}
                </span>
                <h4 className="text-sm sm:text-base font-bold tracking-tight text-white mt-0.5">
                  {previewPhoto.title}
                </h4>
              </div>
              <button
                type="button"
                onClick={() => setPreviewPhoto(null)}
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 active:scale-95 text-white flex items-center justify-center transition-all cursor-pointer"
                aria-label="Close preview"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Modal Image */}
            <div className="relative aspect-[16/9] w-full bg-black/95 flex items-center justify-center">
              <img
                src={previewPhoto.image}
                alt={previewPhoto.title}
                className="w-full h-full object-contain"
              />
            </div>

            {/* Modal Footer */}
            <div className="px-5 py-3 bg-[#080C0A] border-t border-white/10 flex items-center justify-between text-xs font-mono text-white/60">
              <span className="flex items-center gap-1.5 text-[#58E8C5]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#58E8C5] animate-pulse" />
                HEADSPACE 2026 ARCHIVE
              </span>
              <span className="text-[11px] text-white/50">PRESS ESC OR CLICK OUTSIDE TO CLOSE</span>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
