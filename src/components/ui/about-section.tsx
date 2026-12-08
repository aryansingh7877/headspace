"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { InteractiveTravelCard } from "@/components/ui/3d-card";
import {
  Mic2,
  Users2,
  CalendarCheck2,
  Sparkles,
  ArrowRight,
} from "lucide-react";

const PILLAR_CARDS = [
  {
    eyebrow: "PODCASTS",
    title: "Real Conversations",
    description:
      "From deep technical discussions to artistic philosophies and college life, we give every compelling thought a microphone.",
  },
  {
    eyebrow: "CODING & HACKS",
    title: "Building & Hackathons",
    description:
      "Collaborative software sprints, tech showcases, and creative workshops that transform speculative concepts into tangible code.",
  },
  {
    eyebrow: "COMMUNITY",
    title: "Interactive Events",
    description:
      "Open mic sessions, multidisciplinary mixers, and student-led roundtables that foster genuine friendships and creative synergy.",
  },
];

export default function AboutSection3() {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const [scrollProgress, setScrollProgress] = useState(0);
  const [videoLoaded, setVideoLoaded] = useState(false);
  const [shouldLoadVideo, setShouldLoadVideo] = useState(false);

  const targetProgressRef = useRef(0);
  const currentProgressRef = useRef(0);
  const videoDurationRef = useRef(0);
  const isSeekingRef = useRef(false);
  const isInViewRef = useRef(false);

  // High-performance non-overlapping seek: avoids clogging the browser video decoder pipeline
  const requestFrameSeek = () => {
    const video = videoRef.current;
    const duration = videoDurationRef.current;
    if (!video || duration <= 0) return;
    if (isSeekingRef.current) return;

    const targetTime = Math.max(
      0,
      Math.min(duration - 0.04, currentProgressRef.current * duration)
    );

    // Delta threshold prevents redundant seek calls
    if (Math.abs(video.currentTime - targetTime) > 0.02) {
      isSeekingRef.current = true;
      if ("fastSeek" in video && typeof (video as any).fastSeek === "function") {
        try {
          (video as any).fastSeek(targetTime);
        } catch {
          video.currentTime = targetTime;
        }
      } else {
        video.currentTime = targetTime;
      }
    }
  };

  // 1. Progressive video loading & Metadata + Controlled Seeked Event
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const preloadObserver = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldLoadVideo(true);
          preloadObserver.disconnect();
        }
      },
      { rootMargin: "700px 0px" }
    );
    preloadObserver.observe(container);

    return () => preloadObserver.disconnect();
  }, []);

  useEffect(() => {
    if (!shouldLoadVideo) return;
    const video = videoRef.current;
    if (!video) return;

    const handleLoadedMetadata = () => {
      videoDurationRef.current = video.duration || 0;
      video.pause();
      video.currentTime = 0;
      setVideoLoaded(true);
    };

    if (video.readyState >= 1) {
      handleLoadedMetadata();
    } else {
      video.addEventListener("loadedmetadata", handleLoadedMetadata);
    }

    // When previous seek completes, immediately queue the next target without stalling
    const handleSeeked = () => {
      isSeekingRef.current = false;
      requestFrameSeek();
    };

    video.addEventListener("seeked", handleSeeked);

    return () => {
      video.removeEventListener("loadedmetadata", handleLoadedMetadata);
      video.removeEventListener("seeked", handleSeeked);
    };
  }, [shouldLoadVideo]);

  // 2. High-Performance RAF Loop for Silky Smooth Scrubbing (only active when visible)
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let rafId = 0;

    const scrubLoop = () => {
      if (!isInViewRef.current) {
        rafId = 0;
        return;
      }
      const diff = targetProgressRef.current - currentProgressRef.current;

      // Smooth lerp: matches Lenis momentum scroll curve
      if (Math.abs(diff) > 0.0001) {
        currentProgressRef.current += diff * 0.12;
        requestFrameSeek();
      }

      rafId = requestAnimationFrame(scrubLoop);
    };

    const viewObserver = new IntersectionObserver(
      ([entry]) => {
        isInViewRef.current = entry.isIntersecting;
        if (entry.isIntersecting && !rafId) {
          rafId = requestAnimationFrame(scrubLoop);
        }
      },
      { threshold: 0.01 }
    );
    viewObserver.observe(container);

    return () => {
      viewObserver.disconnect();
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  // 3. Scroll Listener: Maps Scroll Position to Video Progress
  useEffect(() => {
    const scrollTarget = containerRef.current?.closest(".ffm-page") || window;

    const handleScroll = () => {
      if (!containerRef.current) return;

      const container = containerRef.current;
      const rect = container.getBoundingClientRect();
      const windowHeight = window.innerHeight;

      // Calculate progress through this multi-screen container (0 to 1)
      const totalScrollable = container.offsetHeight - windowHeight;
      const currentScroll = -rect.top;
      const rawProgress = Math.max(0, Math.min(1, currentScroll / Math.max(1, totalScrollable)));

      targetProgressRef.current = rawProgress;
      setScrollProgress(rawProgress);
    };

    scrollTarget.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => scrollTarget.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section
      id="about"
      data-nav-theme="dark"
      ref={containerRef}
      className="relative w-full min-h-[240vh] sm:min-h-[300vh] bg-[#05080d] text-white font-manrope selection:bg-[#55E8C7] selection:text-[#111111]"
    >
      {/* Seamless Top Transition: Long eased mint-to-dark studio dissolve matching Hero #F5FFFC */}
      <div
        className="absolute top-0 left-0 right-0 h-[28vh] min-h-[180px] sm:h-[46vh] sm:min-h-[320px] max-h-[500px] pointer-events-none z-[5]"
        style={{
          background:
            "linear-gradient(180deg, #F6F2EA 0%, #efeae0 12%, rgba(208, 250, 238, 0.94) 24%, rgba(139, 239, 217, 0.72) 38%, rgba(56, 166, 141, 0.44) 54%, rgba(18, 56, 47, 0.24) 72%, rgba(7, 20, 17, 0.1) 86%, rgba(5, 8, 13, 0) 100%)",
        }}
        aria-hidden="true"
      />

      {/* 
        STICKY VIDEO BACKGROUND:
        - Locks full-screen as the user scrolls
        - Hardware accelerated video with enhanced contrast, saturation, and vividness
        - Scrubs frames forward with camera motion until ending 
      */}
      <div className="sticky top-0 left-0 w-full h-screen overflow-hidden pointer-events-none z-0">
        <video
          ref={videoRef}
          src={shouldLoadVideo ? "/optimized/about-bg-720p.mp4" : undefined}
          poster="/optimized/about-poster.webp"
          className="w-full h-full object-cover object-center scale-[1.015] transform-gpu will-change-[filter,transform] filter contrast-[1.06] brightness-[1.04] saturate-[1.12]"
          playsInline
          muted
          preload={shouldLoadVideo ? "auto" : "none"}
          aria-hidden="true"
        />

        {/* Lighter, high-fidelity dark overlay allowing enhanced video details to shine */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-black/20 to-black/65 pointer-events-none" />
        
        {/* Subtle radial vignette */}
        <div className="absolute inset-0 bg-radial-gradient from-transparent via-[#05080d]/30 to-[#05080d]/85 pointer-events-none" />

        {/* Brand aura mint glow */}
        <div className="absolute -top-32 -left-32 w-96 h-96 bg-[#55E8C7]/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-[#55E8C7]/10 rounded-full blur-3xl pointer-events-none" />
      </div>

      {/* 
        Scroll Sections Container: 
        Elevated content cards that align with the video camera fly-forward 
      */}
      <div className="relative -mt-[100vh] z-10 w-full flex flex-col pointer-events-auto">
        
        {/* ========================================================================= */}
        {/* SECTION 01: OUR PURPOSE & VISION */}
        {/* ========================================================================= */}
        <section className="min-h-[75vh] sm:min-h-screen w-full flex flex-col justify-center items-center px-5 sm:px-8 md:px-16 py-16 sm:py-20">
          <div className="max-w-4xl mx-auto w-full text-center">
            {/* Main Title Reveal */}
            <h2 className="text-3xl sm:text-5xl md:text-7xl font-extrabold tracking-tight text-white uppercase drop-shadow-[0_4px_24px_rgba(0,0,0,0.8)] leading-[1.12]">
              More than a podcast.
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-[#55E8C7] via-white to-[#55E8C7]">
                A community of curious minds.
              </span>
            </h2>
          </div>
        </section>

        {/* ========================================================================= */}
        {/* SECTION 02: OUR COMMUNITY & REAL TEAM SHOWCASE */}
        {/* ========================================================================= */}
        <section className="min-h-[75vh] sm:min-h-screen w-full flex flex-col justify-center items-center px-4 sm:px-8 md:px-16 pt-12 sm:pt-20 pb-8 sm:pb-12">
          <div className="max-w-5xl mx-auto w-full">
            {/* 3D Tilt Image Card with Multi-layer Parallax Elevation */}
            <InteractiveTravelCard
              title="HEADSPACE Core Members"
              subtitle="A place for curious minds, creative thinkers, storytellers and innovators to connect and grow together."
              badge="THE CREW BEHIND THE MIC"
              imageUrl="/optimized/headspace-team.webp"
              href="#explore"
              actionText="JOIN THE CLUB"
            >
              {/* Verified Floating Statistics Bar with 3D Depth */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                <div className="flex flex-col items-center p-3 rounded-xl bg-white/[0.04] border border-white/10 backdrop-blur-sm hover:border-[#55E8C7]/50 hover:bg-white/[0.08] transition-all duration-300">
                  <div className="flex items-center gap-1.5 text-2xl sm:text-3xl font-extrabold text-[#55E8C7]">
                    <Mic2 className="w-5 h-5 text-[#55E8C7]" />
                    <span>2+</span>
                  </div>
                  <span className="text-xs text-white/80 font-medium mt-1">
                    Podcasts Completed
                  </span>
                </div>

                <div className="flex flex-col items-center p-3 rounded-xl bg-white/[0.04] border border-white/10 backdrop-blur-sm hover:border-[#55E8C7]/50 hover:bg-white/[0.08] transition-all duration-300">
                  <div className="flex items-center gap-1.5 text-2xl sm:text-3xl font-extrabold text-[#55E8C7]">
                    <Users2 className="w-5 h-5 text-[#55E8C7]" />
                    <span>5</span>
                  </div>
                  <span className="text-xs text-white/80 font-medium mt-1">
                    Core Members
                  </span>
                </div>

                <div className="flex flex-col items-center p-3 rounded-xl bg-white/[0.04] border border-white/10 backdrop-blur-sm hover:border-[#55E8C7]/50 hover:bg-white/[0.08] transition-all duration-300">
                  <div className="flex items-center gap-1.5 text-2xl sm:text-3xl font-extrabold text-[#55E8C7]">
                    <CalendarCheck2 className="w-5 h-5 text-[#55E8C7]" />
                    <span>3+</span>
                  </div>
                  <span className="text-xs text-white/80 font-medium mt-1">
                    Events Completed
                  </span>
                </div>

                <div className="flex flex-col items-center p-3 rounded-xl bg-white/[0.04] border border-white/10 backdrop-blur-sm hover:border-[#55E8C7]/50 hover:bg-white/[0.08] transition-all duration-300">
                  <div className="flex items-center gap-1.5 text-2xl sm:text-3xl font-extrabold text-white">
                    <Sparkles className="w-5 h-5 text-[#55E8C7]" />
                    <span>100+</span>
                  </div>
                  <span className="text-xs text-white/80 font-medium mt-1">
                    Curious Minds Reached
                  </span>
                </div>
              </div>
            </InteractiveTravelCard>
          </div>
        </section>

        {/* ========================================================================= */}
        {/* SECTION 03: WHAT WE DO & THE HORIZON ACTION */}
        {/* ========================================================================= */}
        <section className="min-h-[80vh] sm:min-h-screen w-full flex flex-col justify-center items-center px-4 sm:px-8 md:px-16 pt-8 sm:pt-10 pb-16 sm:pb-20">
          <div className="max-w-5xl mx-auto w-full">
            {/* Three Pillar Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 mb-8 sm:mb-12">
              {PILLAR_CARDS.map((card) => (
                <motion.div
                  key={card.eyebrow}
                  whileHover={{ y: -6, scale: 1.015 }}
                  transition={{ duration: 0.25 }}
                  className="p-6 rounded-2xl bg-black/60 backdrop-blur-md border border-white/15 hover:border-[#55E8C7]/70 hover:bg-black/75 transition-all duration-300 group shadow-2xl"
                >
                  <div className="text-xs font-mono font-bold text-[#55E8C7] mb-1.5 tracking-wider">
                    {card.eyebrow}
                  </div>
                  <h4 className="text-lg font-bold text-white mb-2">
                    {card.title}
                  </h4>
                  <p className="text-xs sm:text-sm text-white/80 leading-relaxed font-light">
                    {card.description}
                  </p>
                </motion.div>
              ))}
            </div>

            {/* Headline */}
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white mb-4 drop-shadow-[0_4px_24px_rgba(0,0,0,0.8)]">
              Turning curiosity into impactful action.
            </h2>
            <p className="text-sm sm:text-base text-white/85 max-w-2xl mb-10 font-light">
              We bring together students who love exploring ideas, sharing perspectives,
              learning new things and creating something impactful.
            </p>

            {/* Closing Statement Banner with Call to Action */}
            <div className="rounded-3xl bg-black/75 backdrop-blur-xl border border-[#55E8C7]/50 p-5 sm:p-10 flex flex-col md:flex-row items-center justify-between gap-5 sm:gap-6 shadow-[0_0_50px_rgba(85,232,199,0.18)] text-center md:text-left">
              <div>
                <div className="flex items-center justify-center md:justify-start gap-2 text-xs font-mono uppercase tracking-widest text-[#55E8C7] mb-1">
                  <Sparkles className="w-4 h-4 text-[#55E8C7]" />
                  HEADSPACE CLUB 2026
                </div>
                <p className="text-lg sm:text-2xl font-extrabold text-white tracking-tight">
                  “Curious minds. Different perspectives. One community.”
                </p>
              </div>

              <a
                href="#join-orbit"
                onClick={(e) => {
                  e.preventDefault();
                  const target = document.getElementById("join-orbit");
                  if (!target) return;
                  const scroller = document.querySelector(".ffm-page");
                  if (scroller) {
                    const top =
                      scroller.scrollTop +
                      (target.getBoundingClientRect().top -
                        scroller.getBoundingClientRect().top);
                    scroller.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
                  } else {
                    target.scrollIntoView({ behavior: "smooth", block: "start" });
                  }
                }}
                className="w-full md:w-auto justify-center inline-flex items-center gap-3 bg-[#55E8C7] hover:bg-white text-[#111111] font-bold text-xs sm:text-sm px-7 py-4 rounded-full shadow-[0_0_20px_rgba(85,232,199,0.4)] hover:shadow-[0_0_30px_rgba(255,255,255,0.6)] transition-all duration-300 group cursor-pointer shrink-0"
              >
                <span>JOIN THE CLUB</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
            </div>
          </div>
        </section>

      </div>

      {/* Seamless Bottom Transition: Long eased dark-to-mint dissolve into Episodes #55E8C7 */}
      <div
        className="absolute bottom-0 left-0 right-0 h-[28vh] min-h-[180px] sm:h-[44vh] sm:min-h-[300px] max-h-[480px] pointer-events-none z-[5]"
        style={{
          background:
            "linear-gradient(180deg, rgba(85, 232, 197, 0) 0%, rgba(10, 28, 24, 0.14) 16%, rgba(25, 76, 64, 0.36) 34%, rgba(52, 152, 129, 0.64) 54%, rgba(85, 232, 197, 0.88) 76%, rgba(85, 232, 197, 0.98) 90%, #55E8C7 100%)",
        }}
        aria-hidden="true"
      />
    </section>
  );
}
