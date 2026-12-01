"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ExternalLink,
  X,
  ArrowRight,
} from "lucide-react";

export interface EpisodeItem {
  id: string;
  number: string;
  title: string;
  tag: string;
  progressPercent: number;
  thumbnailUrl: string;
  fallbackThumbnailUrl: string;
  videoUrl: string;
}

const EPISODES_DATA: EpisodeItem[] = [
  {
    id: "z3V6Rdbwy-Y",
    number: "EPISODE 01",
    title: "Beyond Marks and Degrees: Communication that Builds Successful Careers",
    tag: "CAREER & COMMUNICATION",
    progressPercent: 85,
    thumbnailUrl: "https://img.youtube.com/vi/z3V6Rdbwy-Y/maxresdefault.jpg",
    fallbackThumbnailUrl: "https://img.youtube.com/vi/z3V6Rdbwy-Y/hqdefault.jpg",
    videoUrl: "https://www.youtube.com/watch?v=z3V6Rdbwy-Y",
  },
  {
    id: "gBi8D2Y3oHo",
    number: "EPISODE 02",
    title: "Beyond Marks and Degrees: Communication that Builds Successful Careers | Episode 02",
    tag: "LEADERSHIP & MINDSET",
    progressPercent: 65,
    thumbnailUrl: "https://img.youtube.com/vi/gBi8D2Y3oHo/maxresdefault.jpg",
    fallbackThumbnailUrl: "https://img.youtube.com/vi/gBi8D2Y3oHo/hqdefault.jpg",
    videoUrl: "https://www.youtube.com/watch?v=gBi8D2Y3oHo",
  },
  {
    id: "xpb5u7toN5E",
    number: "EPISODE 03",
    title: "Beyond Marks and Degrees: Communication that Builds Successful Careers | Episode 03",
    tag: "STUDENT IMPACT",
    progressPercent: 40,
    thumbnailUrl: "https://img.youtube.com/vi/xpb5u7toN5E/maxresdefault.jpg",
    fallbackThumbnailUrl: "https://img.youtube.com/vi/xpb5u7toN5E/hqdefault.jpg",
    videoUrl: "https://www.youtube.com/watch?v=xpb5u7toN5E",
  },
  {
    id: "zxJzWf_l3ag",
    number: "EPISODE 04",
    title: "The 3S behind Effective Communication and Leadership | Episode 01",
    tag: "FOUNDATIONS & CRAFT",
    progressPercent: 90,
    thumbnailUrl: "https://img.youtube.com/vi/zxJzWf_l3ag/maxresdefault.jpg",
    fallbackThumbnailUrl: "https://img.youtube.com/vi/zxJzWf_l3ag/hqdefault.jpg",
    videoUrl: "https://www.youtube.com/watch?v=zxJzWf_l3ag",
  },
];

// 4 repeated sets to create an endless smooth loop
const REPEATED_CARDS = [
  ...EPISODES_DATA.map((ep, i) => ({ ...ep, key: `s1-${ep.id}-${i}`, origIndex: i })),
  ...EPISODES_DATA.map((ep, i) => ({ ...ep, key: `s2-${ep.id}-${i}`, origIndex: i })),
  ...EPISODES_DATA.map((ep, i) => ({ ...ep, key: `s3-${ep.id}-${i}`, origIndex: i })),
  ...EPISODES_DATA.map((ep, i) => ({ ...ep, key: `s4-${ep.id}-${i}`, origIndex: i })),
];

export default function EpisodesSection() {
  const [activeEpisodeIndex, setActiveEpisodeIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [hoveredCardKey, setHoveredCardKey] = useState<string | null>(null);
  const [playingPreviewId, setPlayingPreviewId] = useState<string | null>(null);
  const [selectedModalVideo, setSelectedModalVideo] = useState<EpisodeItem | null>(null);

  const marqueeTrackRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<{ [key: string]: HTMLDivElement | null }>({});
  const hoverTimerRef = useRef<number | null>(null);
  const offsetRef = useRef(0);
  const cycleWidthRef = useRef(0);
  const lastActiveIndexRef = useRef(0);

  const activeEpisode = EPISODES_DATA[activeEpisodeIndex] || EPISODES_DATA[0];

  // Measure single cycle width (4 cards + gaps)
  const measureCycle = useCallback(() => {
    const el1 = cardRefs.current[`s1-${EPISODES_DATA[0].id}-0`];
    const el2 = cardRefs.current[`s2-${EPISODES_DATA[0].id}-0`];
    if (el1 && el2) {
      cycleWidthRef.current = Math.abs(el2.offsetLeft - el1.offsetLeft);
    }
  }, []);

  useEffect(() => {
    measureCycle();
    window.addEventListener("resize", measureCycle);
    return () => window.removeEventListener("resize", measureCycle);
  }, [measureCycle]);

  // Smooth continuous marquee + Realtime center card detection
  useEffect(() => {
    let rafId: number;
    let lastTime = performance.now();
    const speed = 36; // Smooth, slow cinematic pace

    const tick = (now: number) => {
      const dt = (now - lastTime) / 1000;
      lastTime = now;

      if (!isHovered && marqueeTrackRef.current) {
        offsetRef.current -= speed * dt;

        // Loop seamlessly when one full cycle is traversed
        const cycle = cycleWidthRef.current;
        if (cycle > 0 && Math.abs(offsetRef.current) >= cycle) {
          offsetRef.current += cycle;
        }

        marqueeTrackRef.current.style.transform = `translate3d(${offsetRef.current}px, 0, 0)`;

        // Calculate card closest to the horizontal center of the screen
        const screenCenterX = window.innerWidth / 2;
        let closestIndex = lastActiveIndexRef.current;
        let minDistance = Infinity;

        Object.entries(cardRefs.current).forEach(([key, el]) => {
          if (!el) return;
          const rect = el.getBoundingClientRect();
          const cardCenterX = rect.left + rect.width / 2;
          const dist = Math.abs(screenCenterX - cardCenterX);

          if (dist < minDistance) {
            minDistance = dist;
            const match = key.match(/s\d+-.*-(\d+)/);
            if (match) {
              closestIndex = parseInt(match[1], 10);
            }
          }
        });

        if (closestIndex !== lastActiveIndexRef.current) {
          lastActiveIndexRef.current = closestIndex;
          setActiveEpisodeIndex(closestIndex);
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isHovered]);

  // Hover card: pause scroll, update left-side heading, and play video preview
  const handleMouseEnterCard = (item: EpisodeItem, key: string, origIndex: number) => {
    setIsHovered(true);
    setHoveredCardKey(key);
    setActiveEpisodeIndex(origIndex);

    if (hoverTimerRef.current) clearTimeout(hoverTimerRef.current);
    hoverTimerRef.current = window.setTimeout(() => {
      setPlayingPreviewId(item.id);
    }, 180);
  };

  const handleMouseLeaveCard = () => {
    if (hoverTimerRef.current) clearTimeout(hoverTimerRef.current);
    setPlayingPreviewId(null);
    setHoveredCardKey(null);
    setIsHovered(false);
  };

  // Close modal on Escape
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedModalVideo(null);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <section
      id="podcast"
      className="relative z-20 w-full min-h-screen flex flex-col justify-between pt-20 pb-14 sm:pt-28 sm:pb-18 overflow-hidden font-manrope text-[#111111] selection:bg-[#111111] selection:text-[#55E8C7]"
      style={{
        background:
          "linear-gradient(180deg, #55E8C7 0%, #6beccf 16%, #8ef2dc 36%, #bbf7ea 60%, #e1fcf4 82%, #F5FFFC 100%)",
      }}
    >
      {/* ========================================================================= */}
      {/* 1. LEFT-ALIGNED HEADING (UPDATES AS CENTER VIDEO COMES)                   */}
      {/* ========================================================================= */}
      <div className="max-w-7xl mx-auto px-6 sm:px-8 md:px-12 mb-8 sm:mb-10 text-left">
        
        {/* Category Indicator matching Hero eyebrow */}
        <div className="flex items-center gap-2 mb-3">
          <span className="w-1.5 h-1.5 rounded-full bg-[#111111]" />
          <span className="text-xs font-bold tracking-[0.24em] uppercase text-[#111111]/85 font-manrope">
            {activeEpisode.tag}
          </span>
        </div>

        {/* Dynamic Left-Aligned Heading in Hero typography */}
        <div className="min-h-[58px] sm:min-h-[72px] flex items-center">
          <AnimatePresence mode="wait">
            <motion.h2
              key={activeEpisode.id}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.2 }}
              className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold tracking-[-0.03em] text-[#111111] font-manrope leading-[1.2] max-w-4xl"
            >
              {activeEpisode.title}
            </motion.h2>
          </AnimatePresence>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 2. FULL-SCREEN CONTINUOUS MARQUEE CARDS (CLEAN ARTWORK + NETFLIX BAR)    */}
      {/* ========================================================================= */}
      <div className="relative w-full overflow-hidden select-none py-2">
        
        {/* Subtle Edge Fade Gradients matching Hero mint */}
        <div className="absolute top-0 bottom-0 left-0 w-8 sm:w-20 bg-gradient-to-r from-[#7eedd5] to-transparent z-20 pointer-events-none" />
        <div className="absolute top-0 bottom-0 right-0 w-8 sm:w-20 bg-gradient-to-l from-[#7eedd5] to-transparent z-20 pointer-events-none" />

        {/* Marquee Motion Track */}
        <div
          ref={marqueeTrackRef}
          className="flex items-center gap-4 sm:gap-6 w-fit will-change-transform py-3"
        >
          {REPEATED_CARDS.map((item) => {
            const isCardHovered = hoveredCardKey === item.key;
            const isPlaying = isCardHovered && playingPreviewId === item.id;
            const isCentered = activeEpisodeIndex === item.origIndex;

            return (
              <div
                key={item.key}
                ref={(el) => {
                  cardRefs.current[item.key] = el;
                }}
                onMouseEnter={() => handleMouseEnterCard(item, item.key, item.origIndex)}
                onMouseLeave={handleMouseLeaveCard}
                onClick={() => setSelectedModalVideo(item)}
                className={`relative shrink-0 w-[270px] sm:w-[330px] md:w-[380px] aspect-[16/9] rounded-2xl overflow-hidden cursor-pointer transition-all duration-300 transform-gpu bg-black/10 ${
                  isCardHovered
                    ? "scale-[1.03] z-30 border-2 border-[#111111] shadow-xl shadow-black/15 ring-2 ring-[#111111]/10"
                    : isCentered
                    ? "border-2 border-[#111111]/80 shadow-lg shadow-black/10"
                    : "border border-black/15 hover:border-black/40 opacity-90 hover:opacity-100 shadow-sm"
                }`}
              >
                {/* VIDEO PLAYS IN CARD ON HOVER (NO OVERLAY TEXT) */}
                {isPlaying ? (
                  <div className="absolute inset-0 w-full h-full bg-black">
                    <iframe
                      src={`https://www.youtube-nocookie.com/embed/${item.id}?autoplay=1&mute=1&controls=0&modestbranding=1&rel=0&playsinline=1&loop=1&playlist=${item.id}`}
                      title={item.title}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      className="w-full h-full object-cover pointer-events-none scale-105"
                    />
                  </div>
                ) : (
                  /* CLEAN STATIC YOUTUBE THUMBNAIL (NO TEXT OVERLAY) */
                  <img
                    src={item.thumbnailUrl}
                    alt={item.title}
                    className="w-full h-full object-cover object-center select-none"
                    loading="lazy"
                    onError={(e) => {
                      const target = e.currentTarget;
                      if (target.src !== item.fallbackThumbnailUrl) {
                        target.src = item.fallbackThumbnailUrl;
                      }
                    }}
                  />
                )}

                {/* NETFLIX-STYLE CLEAN ACCENT / PROGRESS LINE AT THE BOTTOM (IN BRAND CHARCOAL) */}
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-black/30 z-20 pointer-events-none">
                  <div
                    className={`h-full transition-all duration-300 ${
                      isCardHovered || isCentered ? "bg-[#111111]" : "bg-[#111111]/60"
                    }`}
                    style={{
                      width: isCardHovered || isCentered ? "100%" : `${item.progressPercent}%`,
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 3. CONCLUDING LINE: "MANY MORE TO COME..." (CLEAN & MINIMAL)              */}
      {/* ========================================================================= */}
      <div className="max-w-7xl mx-auto px-6 sm:px-8 md:px-12 mt-14 sm:mt-18 pt-8 border-t border-[#111111]/15 flex flex-col sm:flex-row items-center justify-between gap-4 text-left">
        
        {/* Left Side: Statement */}
        <div className="flex items-center gap-3">
          <span className="w-2.5 h-2.5 rounded-full bg-[#111111]" />
          <h3 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-[#111111] font-manrope tracking-[-0.03em]">
            Many more to come<span className="text-[#111111]/40">...</span>
          </h3>
        </div>

        {/* Right Side: Channel Subscribe Button in Hero Button Style */}
        <a
          href="https://www.youtube.com/@HeadSpaceClub"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2.5 text-xs sm:text-sm font-manrope font-bold tracking-wider uppercase text-white bg-[#111111] hover:bg-black px-6 sm:px-7 py-3 sm:py-3.5 rounded-full transition-all duration-300 shadow-md shadow-black/10 hover:shadow-xl hover:shadow-black/20 hover:scale-[1.03] active:scale-[0.98]"
        >
          <span>Subscribe on YouTube</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </a>
      </div>

      {/* ========================================================================= */}
      {/* 4. THEATER MODAL (FULL SOUND & CONTROLS WHEN CLICKED)                     */}
      {/* ========================================================================= */}
      <AnimatePresence>
        {selectedModalVideo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setSelectedModalVideo(null)}
            className="fixed inset-0 z-50 bg-[#05080d]/94 backdrop-blur-2xl flex items-center justify-center p-4 sm:p-6 md:p-10"
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0, y: 10 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.96, opacity: 0, y: 10 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-5xl rounded-2xl overflow-hidden border border-[#55E8C7]/50 bg-[#06251F] shadow-2xl flex flex-col"
            >
              {/* Modal Header */}
              <div className="flex items-center justify-between px-5 sm:px-7 py-3.5 bg-[#05080d]/90 border-b border-white/10 text-white">
                <div className="flex items-center gap-2.5">
                  <span className="w-2 h-2 rounded-full bg-[#55E8C7]" />
                  <span className="text-xs font-mono font-bold tracking-widest text-[#55E8C7] uppercase">
                    {selectedModalVideo.tag}
                  </span>
                  <span className="text-white/30 hidden sm:inline">•</span>
                  <span className="text-xs sm:text-sm font-semibold text-white/90 line-clamp-1 hidden sm:inline">
                    {selectedModalVideo.title}
                  </span>
                </div>

                <button
                  onClick={() => setSelectedModalVideo(null)}
                  aria-label="Close modal"
                  className="w-8 h-8 rounded-full bg-white/10 hover:bg-[#55E8C7] hover:text-[#111111] text-white flex items-center justify-center transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* 16:9 YouTube Player with Audio & Controls */}
              <div className="relative w-full aspect-[16/9] bg-black">
                <iframe
                  src={`https://www.youtube-nocookie.com/embed/${selectedModalVideo.id}?autoplay=1&rel=0&modestbranding=1`}
                  title={selectedModalVideo.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="w-full h-full border-0"
                />
              </div>

              {/* Modal Footer */}
              <div className="px-5 sm:px-7 py-3 bg-[#05080d]/90 border-t border-white/10 flex items-center justify-between text-white">
                <p className="text-xs text-white/70 font-light line-clamp-1">
                  {selectedModalVideo.title}
                </p>
                <a
                  href={selectedModalVideo.videoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[11px] font-mono text-[#55E8C7] hover:underline shrink-0 ml-4"
                >
                  <span>Open in YouTube</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
