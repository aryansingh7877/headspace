"use client"

import React, { useEffect, useState } from "react"
import { createPortal } from "react-dom"
import { AnimatePresence, motion } from "framer-motion"
import { ArrowUpRight, X } from "lucide-react"

// ============================================================================
// DATA DEFINITIONS & REAL HEADSPACE ASSETS
// ============================================================================

interface ShowcaseItem {
  title: string
  image: string
  url?: string
  objectPosition?: string
}

interface EventConfig {
  id: number
  index: string
  title: string
  shortLabel: string
  poster: string
  backdropImage: string
  items: ShowcaseItem[]
}

const EVENTS: EventConfig[] = [
  {
    id: 0,
    index: "01",
    title: "TECHRACHNA",
    shortLabel: "TECHRACHANA",
    poster: "/optimized/TECHRACHNA_HS.webp",
    backdropImage: "/optimized/rahul_award.webp",
    items: [
      {
        title: "Symbiosis: Human Ingenuity & AI",
        url: "https://www.linkedin.com/pulse/symbiosis-where-human-ingenuity-meets-artificial-intelligence-m-qe7pc/",
        image: "/optimized/harish_article.webp",
        objectPosition: "center 15%",
      },
      {
        title: "Beyond Layoffs & AI in 2026",
        url: "https://www.linkedin.com/pulse/beyond-layoffs-ai-whats-really-happening-tech-jobs-2026-harish-t-vi2jc/",
        image: "/optimized/tanmay_article.webp",
        objectPosition: "center center",
      },
      {
        title: "Ethics of AI & Tech Burnout",
        url: "https://www.linkedin.com/pulse/ethics-al-tech-burnout-we-building-smart-systems-unhealty-jangir-mcczc/",
        image: "/optimized/rahul_award.webp",
        objectPosition: "center 30%",
      },
    ],
  },
  {
    id: 1,
    index: "02",
    title: "WRONG TURN",
    shortLabel: "WRONG TURN",
    poster: "/optimized/WRONG_TURN.webp",
    backdropImage: "/optimized/hs_moment_clip3.webp",
    items: [
      {
        title: "Candid Reactions & Crowd Energy",
        image: "/optimized/hs_moment_clip3.webp",
        objectPosition: "center 20%",
      },
      {
        title: "Unscripted Campus Exchanges",
        image: "/optimized/hs_campus_10s.webp",
        objectPosition: "center 25%",
      },
      {
        title: "Open Stage & Spontaneous Ideas",
        image: "/optimized/hs8.webp",
        objectPosition: "center 60%",
      },
    ],
  },
  {
    id: 2,
    index: "03",
    title: "HEADSPACE PODCAST",
    shortLabel: "HEADSPACE PODCAST",
    poster: "/optimized/PODCAST_HS.webp",
    backdropImage: "/optimized/hs_2.webp",
    items: [
      {
        title: "In-Studio Guest Discourse",
        image: "/optimized/hs_2.webp",
        objectPosition: "center 40%",
      },
      {
        title: "Behind The Microphone & Console",
        image: "/optimized/hs_3.webp",
        objectPosition: "center 55%",
      },
      {
        title: "Stories That Spark Meaningful Change",
        image: "/optimized/hs10.webp",
        objectPosition: "center 45%",
      },
    ],
  },
]

interface LightboxMedia {
  image: string
  title: string
}

function MediaLightbox({
  media,
  onClose,
}: {
  media: LightboxMedia | null
  onClose: () => void
}) {
  useEffect(() => {
    if (!media) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose()
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [media, onClose])

  if (typeof document === "undefined") return null

  return createPortal(
    <AnimatePresence>
      {media && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          data-lenis-prevent
          onClick={onClose}
          className="fixed inset-0 z-[9999] bg-black/85 backdrop-blur-md flex items-center justify-center p-4 sm:p-8 font-manrope"
          role="dialog"
          aria-modal="true"
          aria-label={media.title}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 12 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-4xl w-full max-h-[90vh] flex flex-col items-center"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close preview"
              className="absolute top-2 right-2 sm:top-0 sm:right-0 z-10 w-10 h-10 rounded-full bg-[#0C1411] border border-white/20 text-white hover:bg-[#55E8C7] hover:text-[#080C0A] flex items-center justify-center transition-colors shadow-xl cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="rounded-2xl overflow-hidden bg-[#0C1411] border border-white/15 shadow-2xl p-2 sm:p-3 max-h-[78vh] flex items-center justify-center">
              <img
                src={media.image}
                alt={media.title}
                className="max-h-[72vh] w-auto max-w-full object-contain rounded-xl"
              />
            </div>

            <p className="mt-4 text-center text-sm sm:text-base font-bold text-[#F3F1E9]">
              {media.title}
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  )
}

export default function EventsMomentsSection() {
  const [active, setActive] = useState<number>(2)
  const [preview, setPreview] = useState<LightboxMedia | null>(null)
  const ev = EVENTS[active]

  return (
    <section
      id="events"
      aria-labelledby="events-heading"
      className="relative z-10 w-full -mt-10 sm:-mt-16 lg:-mt-24 pt-2 sm:pt-4 lg:pt-6 pb-16 sm:pb-32 lg:pb-44 font-manrope text-[#080C0A] overflow-hidden selection:bg-[#101413] selection:text-[#55E8C7]"
    >
      {/* Seamless #F6F2EA backdrop starting below the negative top-margin overlap so the curved photo above is never clipped */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-10 sm:top-16 lg:top-24 bottom-0 z-0 bg-[#F6F2EA]"
      />
      <style>{`
        /* Horizontal scanline-striped monumental numbering (matching reference) + footer mint-white-mint gradient */
        .hs-striped-num {
          font-family: 'Manrope', -apple-system, BlinkMacSystemFont, sans-serif;
          font-weight: 800;
          letter-spacing: -0.04em;
          line-height: 0.9;
          background: linear-gradient(90deg, #55E8C7 0%, #FFFFFF 50%, #55E8C7 100%);
          -webkit-background-clip: text;
          background-clip: text;
          -webkit-text-fill-color: transparent;
          color: transparent;
          -webkit-mask-image: repeating-linear-gradient(
            180deg,
            rgba(0, 0, 0, 1) 0px,
            rgba(0, 0, 0, 1) 2.2px,
            rgba(0, 0, 0, 0) 2.2px,
            rgba(0, 0, 0, 0) 4.6px
          );
          mask-image: repeating-linear-gradient(
            180deg,
            rgba(0, 0, 0, 1) 0px,
            rgba(0, 0, 0, 1) 2.2px,
            rgba(0, 0, 0, 0) 2.2px,
            rgba(0, 0, 0, 0) 4.6px
          );
        }

        .hs-striped-num-lg {
          -webkit-mask-image: repeating-linear-gradient(
            180deg,
            rgba(0, 0, 0, 1) 0px,
            rgba(0, 0, 0, 1) 3px,
            rgba(0, 0, 0, 0) 3px,
            rgba(0, 0, 0, 0) 6.4px
          );
          mask-image: repeating-linear-gradient(
            180deg,
            rgba(0, 0, 0, 1) 0px,
            rgba(0, 0, 0, 1) 3px,
            rgba(0, 0, 0, 0) 3px,
            rgba(0, 0, 0, 0) 6.4px
          );
        }

        /* Signature footer gradient text (horizontal) */
        .hs-footer-grad-text {
          background: linear-gradient(90deg, #55E8C7 0%, #FFFFFF 50%, #55E8C7 100%);
          -webkit-background-clip: text;
          background-clip: text;
          -webkit-text-fill-color: transparent;
          color: transparent;
          filter: drop-shadow(0 0 18px rgba(98, 232, 197, 0.2));
        }

        /* Signature footer gradient text (vertical strip orientation) */
        .hs-footer-grad-text-v {
          background: linear-gradient(180deg, #55E8C7 0%, #FFFFFF 50%, #55E8C7 100%);
          -webkit-background-clip: text;
          background-clip: text;
          -webkit-text-fill-color: transparent;
          color: transparent;
          filter: drop-shadow(0 0 14px rgba(98, 232, 197, 0.18));
        }
      `}</style>

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        {/* Clean Editorial Section Header */}
        <div className="text-left mb-10 sm:mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#062A24]/5 border border-[#062A24]/15 mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-[#24B98A] shadow-[0_0_8px_#24B98A]" />
            <span className="text-[11px] font-mono font-bold tracking-[0.2em] uppercase text-[#062A24]">
              EVENTS &amp; MOMENTS
            </span>
          </div>

          <h2
            id="events-heading"
            className="text-3xl sm:text-4xl lg:text-[48px] font-extrabold tracking-[-0.03em] text-[#080C0A] leading-[1.1]"
          >
            Selected Experiences<span className="text-[#24B98A]">.</span>
          </h2>
        </div>

        {/* ================================================================= */}
        {/* INTERACTIVE EXPANDING ACCORDION ROW                               */}
        {/* ================================================================= */}
        <div className="flex flex-col lg:flex-row gap-4 sm:gap-5 lg:h-[465px]">
          {EVENTS.map((item) => {
            const isActive = item.id === active
            return (
              <div
                key={item.id}
                onClick={() => !isActive && setActive(item.id)}
                role={!isActive ? "button" : undefined}
                tabIndex={!isActive ? 0 : undefined}
                onKeyDown={(e) => {
                  if (!isActive && (e.key === "Enter" || e.key === " ")) {
                    e.preventDefault()
                    setActive(item.id)
                  }
                }}
                className={`relative rounded-[26px] overflow-hidden transition-[flex] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  isActive
                    ? "lg:flex-[3.9] bg-gradient-to-br from-[#0F1B17] via-[#0C1411] to-[#080E0C] border-[1.5px] border-[#55E8C7]/70 shadow-[0_28px_68px_rgba(6,42,36,0.25)]"
                    : "lg:flex-[1] min-h-[84px] lg:min-h-0 bg-[#080B0A] border border-[#062A24]/25 cursor-pointer group hover:border-[#55E8C7]/45"
                }`}
              >
                {!isActive ? (
                  /* Collapsed Strip with Scanline-Striped Numeral & Footer-Gradient Label */
                  <div className="relative w-full h-full flex items-center lg:flex-col lg:items-center lg:justify-between p-4 sm:p-5 lg:py-7 lg:px-3">
                    <img
                      src={item.backdropImage}
                      alt={item.title}
                      className="absolute inset-0 w-full h-full object-cover opacity-30 grayscale-[35%] transition-all duration-500 group-hover:opacity-50 group-hover:scale-105"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-[#080B0A]/85 via-[#080B0A]/60 to-[#080B0A]/92" />

                    {/* Desktop Top Scanline-Striped Index Number */}
                    <span
                      aria-hidden="true"
                      className="hidden lg:block relative z-10 hs-striped-num text-[58px] xl:text-[68px] select-none opacity-80 group-hover:opacity-100 transition-opacity duration-300"
                    >
                      {item.index}
                    </span>

                    {/* Desktop Vertical Rotated Footer-Gradient Title */}
                    <span
                      className="hidden lg:block relative z-10 hs-footer-grad-text-v text-[14px] xl:text-[15px] font-extrabold tracking-[0.22em] uppercase whitespace-nowrap select-none opacity-90 group-hover:opacity-100 transition-all duration-300"
                      style={{
                        writingMode: "vertical-rl",
                        transform: "rotate(180deg)",
                      }}
                    >
                      {item.shortLabel}
                    </span>

                    {/* Mobile Horizontal Strip */}
                    <div className="flex lg:hidden relative z-10 items-center justify-between w-full gap-4">
                      <div className="flex items-center gap-3.5 min-w-0">
                        <span
                          aria-hidden="true"
                          className="hs-striped-num text-[38px] shrink-0 select-none"
                        >
                          {item.index}
                        </span>
                        <span className="hs-footer-grad-text text-sm sm:text-base font-extrabold tracking-[0.16em] uppercase truncate">
                          {item.shortLabel}
                        </span>
                      </div>
                      <ArrowUpRight className="w-4 h-4 text-[#55E8C7] shrink-0" />
                    </div>
                  </div>
                ) : (
                  /* Expanded Active Hero Card — Clean Minimal (No Extra AI Copy) */
                  <div className="relative w-full h-full flex flex-col sm:flex-row items-center gap-6 sm:gap-8 lg:gap-12 p-6 sm:p-8 lg:p-10">
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#55E8C7]/45 to-transparent"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full bg-[#55E8C7]/10 blur-3xl"
                    />

                    {/* Poster on Left */}
                    <button
                      type="button"
                      onClick={() =>
                        setPreview({
                          image: item.poster,
                          title: item.title,
                        })
                      }
                      className="group relative h-[240px] sm:h-[360px] lg:h-[395px] w-full sm:w-[265px] lg:w-[295px] shrink-0 rounded-2xl overflow-hidden bg-[#060B09] border border-white/15 p-2.5 flex items-center justify-center cursor-pointer shadow-[0_18px_40px_rgba(0,0,0,0.5)]"
                    >
                      <img
                        src={item.poster}
                        alt={`${item.title} Official Poster`}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-contain rounded-xl transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    </button>

                    {/* Clean Minimal Event Typography on Right */}
                    <div className="relative z-10 flex-1 min-w-0 flex flex-col items-start justify-center text-left w-full">
                      <span
                        aria-hidden="true"
                        className="hs-striped-num hs-striped-num-lg text-[72px] sm:text-[108px] lg:text-[132px] select-none mb-2 sm:mb-3"
                      >
                        {item.index}
                      </span>

                      <h3 className="hs-footer-grad-text text-2xl sm:text-4xl lg:text-[44px] font-extrabold tracking-[-0.03em] leading-[1.08] uppercase">
                        {item.title}
                      </h3>

                      <button
                        type="button"
                        onClick={() =>
                          setPreview({
                            image: item.poster,
                            title: item.title,
                          })
                        }
                        className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#55E8C7] hover:bg-[#77EED3] text-[#080C0A] px-6 py-3 text-xs sm:text-[13px] font-bold tracking-tight transition-all hover:scale-[1.03] active:scale-[0.98] shadow-[0_10px_28px_rgba(85,232,199,0.28)] cursor-pointer"
                      >
                        <span>View Full Poster</span>
                        <ArrowUpRight className="w-4 h-4 stroke-[2.4]" />
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )
          })}
        </div>

        {/* ================================================================= */}
        {/* BOTTOM 3 WIDE CANDID MOMENT / ARTICLE CARDS (NO SUBHEADING)       */}
        {/* ================================================================= */}
        <AnimatePresence mode="wait">
          <motion.div
            key={ev.id}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="grid grid-cols-1 sm:grid-cols-3 gap-5 sm:gap-6 mt-6"
          >
            {ev.items.map((moment, idx) => {
              const inner = (
                <>
                  <img
                    src={moment.image}
                    alt={moment.title}
                    style={{ objectPosition: moment.objectPosition || "center" }}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div
                    className="absolute inset-0"
                    style={{
                      background:
                        "linear-gradient(to top, rgba(5,10,8,0.94) 0%, rgba(5,10,8,0.68) 32%, rgba(5,10,8,0.12) 58%, transparent 100%)",
                    }}
                  />
                  <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5 flex items-end justify-between gap-3 text-left">
                    <p className="hs-footer-grad-text text-sm sm:text-[15.5px] font-bold leading-snug truncate">
                      {moment.title}
                    </p>
                    <ArrowUpRight className="w-4 h-4 text-[#55E8C7] shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </>
              )

              const cls =
                "group relative aspect-[16/10] sm:aspect-[15/10] rounded-[20px] overflow-hidden bg-[#0C1411] border border-[#062A24]/15 hover:border-[#55E8C7]/55 shadow-[0_16px_38px_rgba(6,42,36,0.16)] transition-all duration-300 cursor-pointer block"

              return moment.url ? (
                <a
                  key={idx}
                  href={moment.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cls}
                >
                  {inner}
                </a>
              ) : (
                <button
                  key={idx}
                  type="button"
                  onClick={() =>
                    setPreview({
                      image: moment.image,
                      title: moment.title,
                    })
                  }
                  className={cls}
                >
                  {inner}
                </button>
              )
            })}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Full-Resolution Lightbox Preview */}
      <MediaLightbox media={preview} onClose={() => setPreview(null)} />
    </section>
  )
}
