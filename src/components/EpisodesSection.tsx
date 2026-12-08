"use client";

import React, { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, ExternalLink, Play, X } from "lucide-react";

export interface EpisodeItem {
  id: string;
  index: string;
  number: string;
  title: string;
  shortTitle: string;
  guest: string;
  info: string;
  tag: string;
  thumbnailUrl: string;
  fallbackThumbnailUrl: string;
  videoUrl: string;
}

const EPISODES: EpisodeItem[] = [
  {
    id: "z3V6Rdbwy-Y",
    index: "01",
    number: "EPISODE 01",
    title: "Beyond Marks and Degrees: Communication that Builds Successful Careers",
    shortTitle: "Beyond Marks & Degrees",
    guest: "Ms. Srutha Keerthi R · GTM Strategy Manager, Databricks India",
    info: "Talk, Think, Transform — why communication, curiosity, and real-world readiness matter beyond classroom grades.",
    tag: "CAREER & COMMUNICATION",
    thumbnailUrl: "https://img.youtube.com/vi/z3V6Rdbwy-Y/maxresdefault.jpg",
    fallbackThumbnailUrl: "https://img.youtube.com/vi/z3V6Rdbwy-Y/hqdefault.jpg",
    videoUrl: "https://www.youtube.com/watch?v=z3V6Rdbwy-Y",
  },
  {
    id: "gBi8D2Y3oHo",
    index: "02",
    number: "EPISODE 02",
    title: "Beyond Marks and Degrees: Communication that Builds Successful Careers | Part 02",
    shortTitle: "Beyond Marks & Degrees",
    guest: "Ms. Srutha Keerthi R · GTM Strategy Manager, Databricks India",
    info: "Part two of our conversation on bridging MCA-BMSIT&M with the industry, mindset shifts, and speaking with clarity.",
    tag: "LEADERSHIP & MINDSET",
    thumbnailUrl: "https://img.youtube.com/vi/gBi8D2Y3oHo/maxresdefault.jpg",
    fallbackThumbnailUrl: "https://img.youtube.com/vi/gBi8D2Y3oHo/hqdefault.jpg",
    videoUrl: "https://www.youtube.com/watch?v=gBi8D2Y3oHo",
  },
  {
    id: "xpb5u7toN5E",
    index: "03",
    number: "EPISODE 03",
    title: "Beyond Marks and Degrees: Communication that Builds Successful Careers | Part 03",
    shortTitle: "Beyond Marks & Degrees",
    guest: "Ms. Srutha Keerthi R · GTM Strategy Manager, Databricks India",
    info: "Concluding the 3T series with practical takeaways for students stepping into corporate teams and building lasting impact.",
    tag: "STUDENT IMPACT",
    thumbnailUrl: "https://img.youtube.com/vi/xpb5u7toN5E/maxresdefault.jpg",
    fallbackThumbnailUrl: "https://img.youtube.com/vi/xpb5u7toN5E/hqdefault.jpg",
    videoUrl: "https://www.youtube.com/watch?v=xpb5u7toN5E",
  },
  {
    id: "zxJzWf_l3ag",
    index: "04",
    number: "EPISODE 04",
    title: "The 3S Behind Effective Communication and Leadership",
    shortTitle: "Simple, Strategic, Seamless",
    guest: "Dr. Rashmi Prakash · International Soft Skills Trainer",
    info: "Unpacking the 3S framework behind confident public speaking, everyday leadership, and meaningful conversations.",
    tag: "FOUNDATIONS & CRAFT",
    thumbnailUrl: "https://img.youtube.com/vi/zxJzWf_l3ag/maxresdefault.jpg",
    fallbackThumbnailUrl: "https://img.youtube.com/vi/zxJzWf_l3ag/hqdefault.jpg",
    videoUrl: "https://www.youtube.com/watch?v=zxJzWf_l3ag",
  },
];

// 8-card pool (2 full sets of 4 episodes) for seamless continuous 3D wrapping
const POOL = [
  ...EPISODES.map((ep, origIdx) => ({ ep, origIdx, key: `a-${ep.id}` })),
  ...EPISODES.map((ep, origIdx) => ({ ep, origIdx, key: `b-${ep.id}` })),
];

// Piecewise smooth Hermite/linear interpolation matching exact verified Coverflow gaps
function lerpStops(absD: number, stops: [number, number][]): number {
  if (absD <= stops[0][0]) return stops[0][1];
  for (let i = 0; i < stops.length - 1; i++) {
    const [x0, y0] = stops[i];
    const [x1, y1] = stops[i + 1];
    if (absD <= x1) {
      const t = (absD - x0) / (x1 - x0);
      return y0 + (y1 - y0) * t;
    }
  }
  return stops[stops.length - 1][1];
}

const X_STOPS: [number, number][] = [
  [0, 0],
  [1, 95],
  [2, 153],
  [3, 198],
  [4, 232],
];

const ROT_STOPS: [number, number][] = [
  [0, 0],
  [1, 30],
  [2, 58],
  [3, 68],
  [4, 72],
];

const SCALE_STOPS: [number, number][] = [
  [0, 1],
  [1, 0.8],
  [2, 0.68],
  [3, 0.56],
  [4, 0.48],
];

const OPACITY_STOPS: [number, number][] = [
  [0, 1],
  [1, 0.96],
  [2, 0.56],
  [2.55, 0],
  [4, 0],
];

function YouTubeTheaterModal({
  episode,
  onClose,
}: {
  episode: EpisodeItem | null;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!episode) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [episode, onClose]);

  if (typeof document === "undefined") return null;

  return createPortal(
    <AnimatePresence>
      {episode && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          data-lenis-prevent
          onClick={onClose}
          className="fixed inset-0 z-[9999] bg-black/88 backdrop-blur-xl flex items-center justify-center p-4 sm:p-6 md:p-10 font-manrope"
          role="dialog"
          aria-modal="true"
          aria-label={episode.title}
        >
          <motion.div
            initial={{ scale: 0.95, opacity: 0, y: 12 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 12 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-5xl rounded-2xl overflow-hidden border border-[#55E8C7]/45 bg-[#080E0C] shadow-[0_32px_90px_rgba(0,0,0,0.82)] flex flex-col"
          >
            <div className="flex items-center justify-between px-5 sm:px-7 py-3.5 bg-[#060A09] border-b border-white/10 text-white gap-4">
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="w-2 h-2 rounded-full bg-[#55E8C7] shrink-0" />
                <span className="text-xs font-mono font-bold tracking-widest text-[#55E8C7] uppercase shrink-0">
                  {episode.number}
                </span>
                <span className="text-white/25 hidden sm:inline">·</span>
                <span className="text-xs sm:text-sm font-semibold text-[#F3F1E9]/90 truncate hidden sm:inline">
                  {episode.title}
                </span>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close video player"
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-[#55E8C7] hover:text-[#080C0A] text-white flex items-center justify-center transition-colors cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="relative w-full aspect-[16/9] bg-black">
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${episode.id}?autoplay=1&rel=0&modestbranding=1`}
                title={episode.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="w-full h-full border-0"
              />
            </div>

            <div className="px-4 sm:px-7 py-3 bg-[#060A09] border-t border-white/10 flex flex-wrap items-center justify-between gap-2 sm:gap-4 text-white">
              <p className="text-xs text-[#DCE9DF]/70 truncate max-w-full sm:max-w-[72%]">
                With {episode.guest} · {episode.tag}
              </p>
              <a
                href={episode.videoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[11px] font-mono font-semibold text-[#55E8C7] hover:underline shrink-0"
              >
                <span>Open on YouTube</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}

export default function EpisodesSection() {
  const [activeEpIndex, setActiveEpIndex] = useState(0);
  const [modalEpisode, setModalEpisode] = useState<EpisodeItem | null>(null);

  const sectionRef = useRef<HTMLElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const imgRefs = useRef<(HTMLImageElement | null)[]>([]);
  const isHoveredRef = useRef(false);
  const modalOpenRef = useRef(false);
  const phaseRef = useRef(0);
  const lastActiveRef = useRef(0);

  useEffect(() => {
    modalOpenRef.current = Boolean(modalEpisode);
  }, [modalEpisode]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const total = POOL.length; // 8
    const speed = 0.105; // Slow, luxurious gallery glide (~9.5s per episode)
    let rafId = 0;
    let isVisible = true;
    let lastTime = performance.now();

    const applyLayout = (phase: number) => {
      let closestIdx = lastActiveRef.current;
      let minAbsD = Infinity;

      for (let i = 0; i < total; i++) {
        const el = cardRefs.current[i];
        const img = imgRefs.current[i];
        if (!el) continue;

        // Wrap card distance smoothly into [-total/2, +total/2)
        let d = (i - phase) % total;
        if (d < -total / 2) d += total;
        if (d >= total / 2) d -= total;

        const absD = Math.abs(d);
        const sign = d < 0 ? -1 : 1;

        if (absD < minAbsD) {
          minAbsD = absD;
          closestIdx = POOL[i].origIdx;
        }

        const tx = sign * lerpStops(absD, X_STOPS);
        const ry = sign * lerpStops(absD, ROT_STOPS);
        const sc = lerpStops(absD, SCALE_STOPS);
        const op = lerpStops(absD, OPACITY_STOPS);
        const isCenterish = absD < 0.42;

        el.style.transform = `translate3d(${tx.toFixed(2)}%, 0, 0) perspective(950px) rotateY(${ry.toFixed(2)}deg) scale(${sc.toFixed(4)})`;
        el.style.opacity = op.toFixed(3);
        el.style.zIndex = `${Math.round(40 - absD * 10)}`;
        el.style.pointerEvents = op > 0.2 ? "auto" : "none";

        // Smoothly accent border & glow as card crosses the center spotlight
        const centerFocus = Math.max(0, 1 - absD / 0.65);
        el.style.borderColor =
          centerFocus > 0.05
            ? `rgba(85, 232, 199, ${(0.25 + centerFocus * 0.75).toFixed(2)})`
            : "rgba(8, 12, 10, 0.3)";
        el.style.borderWidth = isCenterish ? "2.5px" : "1px";
        el.style.boxShadow =
          centerFocus > 0.1
            ? `0 32px 72px rgba(6, 42, 36, ${(0.22 + centerFocus * 0.14).toFixed(2)}), 0 0 28px rgba(85, 232, 199, ${(centerFocus * 0.3).toFixed(2)})`
            : "0 20px 44px rgba(6, 42, 36, 0.2)";

        if (img) {
          const brightness = 0.44 + Math.max(0, 1 - absD / 0.9) * 0.56;
          const saturate = 0.78 + Math.max(0, 1 - absD / 0.9) * 0.22;
          img.style.filter = `brightness(${brightness.toFixed(3)}) saturate(${saturate.toFixed(3)})`;
        }
      }

      if (closestIdx !== lastActiveRef.current) {
        lastActiveRef.current = closestIdx;
        setActiveEpIndex(closestIdx);
      }
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        if (isVisible) lastTime = performance.now();
      },
      { threshold: 0.02 }
    );
    io.observe(section);

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      if (isVisible && !isHoveredRef.current && !modalOpenRef.current && !prefersReduced) {
        phaseRef.current = (phaseRef.current + speed * dt) % total;
        applyLayout(phaseRef.current);
      }

      rafId = requestAnimationFrame(tick);
    };

    // Initial placement
    applyLayout(0);
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      io.disconnect();
    };
  }, []);

  const activeEp = EPISODES[activeEpIndex] || EPISODES[0];

  return (
    <section
      ref={sectionRef}
      id="podcast"
      aria-labelledby="episodes-heading"
      className="relative z-20 w-full py-20 sm:py-24 lg:py-28 overflow-hidden font-manrope text-[#080C0A] select-none selection:bg-[#080C0A] selection:text-[#55E8C7]"
      style={{
        background:
          "linear-gradient(180deg, #55E8C7 0%, #71EED2 22%, #A6F5E3 48%, #DCEFE8 76%, #F6F2EA 100%)",
      }}
    >
      <style>{`
        @keyframes hs-eq-pulse {
          0%, 100% { transform: scaleY(0.45); opacity: 0.65; }
          50% { transform: scaleY(1); opacity: 1; }
        }
        .hs-eq-bar {
          transform-origin: center;
          animation: hs-eq-pulse 1.2s ease-in-out infinite;
        }
        .hs-originals-watermark {
          background: linear-gradient(
            180deg,
            rgba(255, 255, 255, 0.8) 0%,
            rgba(255, 255, 255, 0.56) 62%,
            rgba(255, 255, 255, 0.14) 100%
          );
          -webkit-background-clip: text;
          background-clip: text;
          -webkit-text-fill-color: transparent;
          color: transparent;
          filter: drop-shadow(0 2px 18px rgba(6, 42, 36, 0.06));
        }
        @media (prefers-reduced-motion: reduce) {
          .hs-eq-bar { animation: none !important; }
        }
      `}</style>

      {/* ===================================================================== */}
      {/* 1. ASYMMETRIC EDITORIAL HEADER (CALM, STATIC, ALIGNED WITH SITE GRID) */}
      {/* ===================================================================== */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 mb-12 sm:mb-16 lg:mb-20">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0C1411] text-[#F3F1E9] text-[10.5px] font-mono font-bold tracking-[0.2em] uppercase mb-5 shadow-md">
          <span className="w-1.5 h-1.5 rounded-full bg-[#55E8C7] animate-pulse" />
          <span>HEADSPACE PODCAST · ON AIR</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-10 items-end">
          <div className="lg:col-span-7 text-left">
            <h2
              id="episodes-heading"
              className="text-3xl sm:text-4xl md:text-5xl lg:text-[56px] font-extrabold tracking-[-0.038em] text-[#080C0A] leading-[1.04]"
            >
              Real Voices.
              <br />
              <span className="text-[#062A24]/75">Unfiltered Ideas</span>
              <span className="text-white">.</span>
            </h2>
          </div>

          {/* Live Video Details (updates automatically on center glide or card hover) */}
          <div className="lg:col-span-5 text-left flex flex-col items-start justify-end lg:border-l lg:border-[#062A24]/20 lg:pl-7 min-h-[136px] sm:min-h-[116px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeEp.id}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -5 }}
                transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                className="max-w-md text-left"
              >
                <div className="text-[10.5px] font-mono font-bold uppercase tracking-[0.18em] text-black mb-1.5">
                  {activeEp.tag}
                </div>

                <h3 className="text-base sm:text-lg font-extrabold tracking-[-0.02em] text-black leading-snug">
                  {activeEp.shortTitle}
                </h3>

                <p className="mt-1 text-xs sm:text-[13.5px] text-black font-bold leading-[1.6]">
                  {activeEp.info}
                </p>

                <p className="mt-2 text-[10.5px] font-mono font-bold uppercase tracking-[0.12em] text-black">
                  {activeEp.guest}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Stage Wrapper: Cards pulled lower (pt-*) so ORIGINALS displays boldly & clearly above them */}
      <div
        className="relative z-10 w-full pt-12 sm:pt-20 md:pt-24 lg:pt-28"
        onMouseEnter={() => {
          isHoveredRef.current = true;
        }}
        onMouseLeave={() => {
          isHoveredRef.current = false;
        }}
      >
        {/* Clearly Visible Monumental ORIGINALS Watermark */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 flex justify-center overflow-hidden z-0"
        >
          <span className="hs-originals-watermark text-[17.5vw] font-extrabold tracking-[-0.035em] leading-[0.88] uppercase whitespace-nowrap">
            ORIGINALS
          </span>
        </div>

        {/* Continuous Automatic Infinite 3D Curved Cinema Coverflow */}
        <div className="relative z-10 w-full h-[220px] sm:h-[285px] md:h-[315px] lg:h-[340px] flex items-center justify-center">
          {POOL.map(({ ep, origIdx, key }, i) => (
            <div
              key={key}
              ref={(el) => {
                cardRefs.current[i] = el;
              }}
              onMouseEnter={() => {
                lastActiveRef.current = origIdx;
                setActiveEpIndex(origIdx);
              }}
              onClick={() => setModalEpisode(ep)}
              role="button"
              tabIndex={i < 4 ? 0 : -1}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setModalEpisode(ep);
                }
              }}
              aria-label={`Play ${ep.title}`}
              className="group absolute w-[80vw] max-w-[330px] sm:max-w-[420px] md:max-w-[465px] lg:max-w-[500px] xl:max-w-[535px] aspect-[16/9] rounded-[18px] sm:rounded-[20px] overflow-hidden cursor-pointer bg-[#0B1210] border border-solid will-change-transform"
            >
              <img
                ref={(el) => {
                  imgRefs.current[i] = el;
                }}
                src={ep.thumbnailUrl}
                alt={ep.title}
                loading="lazy"
                decoding="async"
                onError={(e) => {
                  const t = e.currentTarget;
                  if (t.src !== ep.fallbackThumbnailUrl) t.src = ep.fallbackThumbnailUrl;
                }}
                className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
                draggable={false}
              />

              {/* Hover-revealed PLAY pill (keeps original cover poster readable at rest) */}
              <div className="pointer-events-none absolute inset-0 bg-[#060B09]/0 group-hover:bg-[#060B09]/40 transition-colors duration-300 flex items-center justify-center">
                <span className="inline-flex items-center gap-2.5 rounded-full bg-[#55E8C7] text-[#080C0A] px-5 sm:px-6 py-2.5 sm:py-3 text-xs sm:text-[13px] font-mono font-bold tracking-[0.12em] uppercase shadow-[0_14px_34px_rgba(0,0,0,0.5)] opacity-0 scale-95 group-hover:opacity-100 group-hover:scale-100 transition-all duration-300">
                  <Play className="w-3.5 h-3.5 fill-current" />
                  <span>PLAY VIDEO</span>
                </span>
              </div>

              {/* Subtle corner play badge */}
              <span className="pointer-events-none absolute top-3.5 right-3.5 w-9 h-9 rounded-full bg-[#0C1411]/80 border border-[#55E8C7]/60 text-[#55E8C7] backdrop-blur-md flex items-center justify-center shadow-lg transition-opacity duration-300 group-hover:opacity-0">
                <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Subtle Mint Equalizer Accent */}
      <div className="relative z-10 mt-8 sm:mt-10 flex justify-center" aria-hidden="true">
        <div className="flex items-center gap-1.5 h-5">
          {[4, 14, 18, 9, 14, 6].map((h, i) => (
            <span
              key={i}
              className="w-1 rounded-full bg-[#24B98A]/80 hs-eq-bar"
              style={{ height: `${h}px`, animationDelay: `${i * 0.14}s` }}
            />
          ))}
        </div>
      </div>

      {/* Concluding Editorial Bar: "Many more to come..." + Subscribe CTA */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 mt-10 sm:mt-12 pt-7 border-t border-[#080C0A]/15 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="w-2.5 h-2.5 rounded-full bg-[#080C0A]" />
          <h3 className="text-xl sm:text-2xl md:text-[28px] font-extrabold text-[#080C0A] tracking-[-0.03em]">
            Many more to come<span className="text-[#080C0A]/35">...</span>
          </h3>
        </div>

        <a
          href="https://www.youtube.com/@HeadSpaceClub"
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex items-center gap-2.5 rounded-full bg-[#080C0A] hover:bg-[#062A24] text-white pl-2 pr-6 py-2 shadow-[0_12px_28px_rgba(6,42,36,0.18)] hover:shadow-[0_16px_38px_rgba(6,42,36,0.26)] transition-all duration-300 hover:scale-[1.03] active:scale-[0.98] shrink-0"
        >
          <span className="w-8 h-8 rounded-full bg-[#55E8C7] text-[#080C0A] flex items-center justify-center">
            <ArrowUpRight className="w-4 h-4 stroke-[2.5] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
          <span className="text-xs font-mono font-bold uppercase tracking-[0.14em]">
            Subscribe on YouTube
          </span>
        </a>
      </div>

      {/* Full-Viewport Portaled YouTube Player */}
      <YouTubeTheaterModal
        episode={modalEpisode}
        onClose={() => setModalEpisode(null)}
      />
    </section>
  );
}
