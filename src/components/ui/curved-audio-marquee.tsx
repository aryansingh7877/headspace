"use client";

import * as React from "react";
import { useEffect, useId, useRef, useState } from "react";
import { gsap } from "gsap";
import { cn } from "@/lib/utils";

const MARQUEE_PHRASES = [
  "CURIOUS MINDS, REAL IMPACT.",
  "CONVERSATIONS THAT MATTER.",
  "IDEAS WORTH SHARING.",
  "VOICES THAT INSPIRE.",
  "THINK. SPEAK. CONNECT.",
];

// Cadence inspired by the reference waveform: gentle pauses on left rising to expressive voice crest
const WAVEFORM_BARS = [
  { minH: 10, maxH: 20, duration: 0.72, delay: 0.0 },
  { minH: 4, maxH: 9, duration: 0.85, delay: 0.1 },
  { minH: 4, maxH: 8, duration: 0.9, delay: 0.22 },
  { minH: 10, maxH: 22, duration: 0.68, delay: 0.06 },
  { minH: 20, maxH: 36, duration: 0.6, delay: 0.16 },
  { minH: 10, maxH: 20, duration: 0.74, delay: 0.28 },
  { minH: 4, maxH: 10, duration: 0.82, delay: 0.12 },
  { minH: 4, maxH: 9, duration: 0.88, delay: 0.24 },
  { minH: 9, maxH: 18, duration: 0.7, delay: 0.32 },
  { minH: 14, maxH: 28, duration: 0.64, delay: 0.08 },
  { minH: 18, maxH: 34, duration: 0.62, delay: 0.18 },
  { minH: 24, maxH: 40, duration: 0.56, delay: 0.04 },
  { minH: 22, maxH: 38, duration: 0.66, delay: 0.2 },
  { minH: 16, maxH: 30, duration: 0.72, delay: 0.3 },
  { minH: 20, maxH: 36, duration: 0.6, delay: 0.14 },
  { minH: 24, maxH: 40, duration: 0.58, delay: 0.26 },
  { minH: 18, maxH: 34, duration: 0.68, delay: 0.12 },
];

// Sweeping loop-de-loop curve (viewBox 1400 x 430, focal valley shifted up to y = 332 for crisp bottom clearance)
const VISIBLE_CURVE_D =
  "M -80 201 C 60 197, 245 196, 285 144 C 325 92, 285 44, 215 44 C 145 44, 110 98, 145 154 C 215 266, 450 342, 700 332 C 950 322, 1240 272, 1520 204";

// Extended off-screen along exact entry/exit tangents so startOffset remains >= 0
const TEXT_FOLLOW_PATH_D =
  "M -2980 284 L -80 201 C 60 197, 245 196, 285 144 C 325 92, 285 44, 215 44 C 145 44, 110 98, 145 154 C 215 266, 450 342, 700 332 C 950 322, 1240 272, 1520 204 L 2360 0";

const PhraseCycle = ({
  suffix = "",
  muted = false,
  gradientId,
}: {
  suffix?: string;
  muted?: boolean;
  gradientId?: string;
}) => (
  <>
    {MARQUEE_PHRASES.map((phrase, idx) => (
      <React.Fragment key={`${suffix}-${phrase}`}>
        <tspan
          fill={
            muted
              ? "rgba(166, 176, 172, 0.42)"
              : gradientId
              ? `url(#${gradientId})`
              : idx % 2 === 0
              ? "#F5FFFC"
              : "#62E8C5"
          }
        >
          {phrase}
          {"\u00A0\u00A0\u00A0"}
        </tspan>
        <tspan fill={muted ? "rgba(146, 155, 151, 0.46)" : "#62E8C5"}>✦</tspan>
        <tspan fill={muted ? "rgba(166, 176, 172, 0.42)" : "#F5FFFC"}>
          {"\u00A0\u00A0\u00A0"}
        </tspan>
      </React.Fragment>
    ))}
  </>
);

export interface CurvedAudioMarqueeProps {
  className?: string;
}

export function CurvedAudioMarquee({ className }: CurvedAudioMarqueeProps) {
  const rawId = useId();
  const safeId = rawId.replace(/[^a-zA-Z0-9_-]/g, "");
  const ribbonPathId = `hs-ribbon-${safeId}`;
  const textPathId = `hs-text-path-${safeId}`;
  const leftClipId = `hs-left-clip-${safeId}`;
  const rightClipId = `hs-right-clip-${safeId}`;
  const capsuleGradId = `hs-capsule-grad-${safeId}`;
  const ribbonTextGradId = `hs-ribbon-text-grad-${safeId}`;
  const capsuleInnerClipId = `hs-capsule-inner-${safeId}`;
  const capsuleShadowId = `hs-capsule-shadow-${safeId}`;
  const ribbonShadowId = `hs-ribbon-shadow-${safeId}`;

  const containerRef = useRef<HTMLDivElement>(null);
  const measureTextRef = useRef<SVGTextElement>(null);
  const leftTextPathRef = useRef<SVGTextPathElement>(null);
  const rightTextPathRef = useRef<SVGTextPathElement>(null);
  const capsuleGroupRef = useRef<SVGGElement>(null);
  const barRefs = useRef<(SVGRectElement | null)[]>([]);
  const [isHovered, setIsHovered] = useState(false);

  const marqueeTweenRef = useRef<gsap.core.Tween | null>(null);
  const barTweensRef = useRef<gsap.core.Tween[]>([]);

  const centerX = 700;
  const centerY = 332;
  const capsuleW = 166;
  const capsuleH = 76;
  const capsuleRx = capsuleH / 2;
  const barGap = 7.2;
  const barWidth = 3;
  const totalWaveW = (WAVEFORM_BARS.length - 1) * barGap;
  const startBarX = centerX - totalWaveW / 2 - barWidth / 2;

  useEffect(() => {
    if (typeof window === "undefined") return;
    let isCancelled = false;
    let mm: gsap.MatchMedia | null = null;
    let io: IntersectionObserver | null = null;

    const initAnimations = () => {
      if (isCancelled) return;
      const leftEl = leftTextPathRef.current;
      const rightEl = rightTextPathRef.current;
      const measureEl = measureTextRef.current;
      if (!leftEl || !rightEl || !measureEl) return;

      const measuredLen = measureEl.getComputedTextLength();
      const cycleLen = measuredLen > 100 ? measuredLen : 1320;

      mm = gsap.matchMedia();
      mm.add(
        {
          reduceMotion: "(prefers-reduced-motion: reduce)",
          allowMotion: "(prefers-reduced-motion: no-preference)",
        },
        (context) => {
          const reduceMotion = context.conditions?.reduceMotion ?? false;

          if (reduceMotion) {
            const offset = String(Math.round(cycleLen * 0.35));
            leftEl.setAttribute("startOffset", offset);
            rightEl.setAttribute("startOffset", offset);
            return;
          }

          // Synchronized continuous loop across both left-grey and right-ribbon textPaths
          const duration = Math.max(22, cycleLen / 50);
          marqueeTweenRef.current = gsap.fromTo(
            [leftEl, rightEl],
            { attr: { startOffset: cycleLen } },
            {
              attr: { startOffset: 0 },
              duration,
              ease: "none",
              repeat: -1,
            }
          );

          // Gentle floating motion on the central audio waveform capsule
          let capsuleTween: gsap.core.Tween | null = null;
          if (capsuleGroupRef.current) {
            capsuleTween = gsap.to(capsuleGroupRef.current, {
              y: -3.5,
              duration: 2.9,
              ease: "sine.inOut",
              repeat: -1,
              yoyo: true,
            });
          }

          // Animate SVG y + height attributes directly so every bar stays dead-centered inside the pill
          barTweensRef.current = [];
          barRefs.current.forEach((barEl, idx) => {
            const spec = WAVEFORM_BARS[idx];
            if (!barEl || !spec) return;
            const tween = gsap.fromTo(
              barEl,
              {
                attr: {
                  height: spec.minH,
                  y: centerY - spec.minH / 2,
                },
              },
              {
                attr: {
                  height: spec.maxH,
                  y: centerY - spec.maxH / 2,
                },
                duration: spec.duration,
                delay: spec.delay,
                ease: "sine.inOut",
                repeat: -1,
                yoyo: true,
              }
            );
            barTweensRef.current.push(tween);
          });

          // Pause off-screen SVG animations to save CPU/battery until near viewport
          if (containerRef.current) {
            io = new IntersectionObserver(
              ([entry]) => {
                const active = entry.isIntersecting;
                marqueeTweenRef.current?.paused(!active);
                capsuleTween?.paused(!active);
                barTweensRef.current.forEach((t) => t.paused(!active));
              },
              { rootMargin: "200px 0px" }
            );
            io.observe(containerRef.current);
          }
        }
      );
    };

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(initAnimations);
    } else {
      initAnimations();
    }

    return () => {
      isCancelled = true;
      io?.disconnect();
      marqueeTweenRef.current = null;
      barTweensRef.current = [];
      mm?.revert();
    };
  }, []);

  // Subtle audio-reactive tempo shift on hover
  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    if (marqueeTweenRef.current) {
      gsap.to(marqueeTweenRef.current, {
        timeScale: isHovered ? 0.65 : 1,
        duration: 0.4,
        ease: "power2.out",
      });
    }
    barTweensRef.current.forEach((tween) => {
      gsap.to(tween, {
        timeScale: isHovered ? 1.45 : 1,
        duration: 0.35,
        ease: "power2.out",
      });
    });
  }, [isHovered]);

  return (
    <div
      ref={containerRef}
      className={cn(
        "relative w-full overflow-hidden select-none pt-0 pb-4 sm:pt-1 sm:pb-6",
        className
      )}
      style={{
        background:
          "linear-gradient(180deg, #050706 0%, #070A09 22%, #080B0A 74%, #080B0A 100%)",
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Subtle ambient mint glow behind the central audio capsule */}
      <div
        className="pointer-events-none absolute left-1/2 bottom-14 sm:bottom-16 -translate-x-1/2 w-[260px] sm:w-[340px] h-[130px] sm:h-[160px] rounded-full blur-3xl opacity-45"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(85, 232, 197, 0.28) 0%, rgba(165, 245, 225, 0.08) 55%, transparent 80%)",
        }}
        aria-hidden="true"
      />

      <div className="relative w-full aspect-[1400/430] min-h-[145px] sm:aspect-auto sm:h-[310px] md:h-[370px] lg:h-[31vw] lg:max-h-[540px]">
        <svg
          viewBox="0 0 1400 430"
          preserveAspectRatio="xMidYMid meet"
          className="block w-full h-full overflow-visible"
          role="img"
          aria-label="HEADSPACE curved studio marquee: Curious minds, real impact. Conversations that matter. Ideas worth sharing. Voices that inspire. Think. Speak. Connect."
        >
          <defs>
            <path id={ribbonPathId} d={VISIBLE_CURVE_D} />
            <path id={textPathId} d={TEXT_FOLLOW_PATH_D} />

            {/* Left side of capsule: muted grey looping text without ribbon */}
            <clipPath id={leftClipId}>
              <rect x="-200" y="-40" width={centerX + 200} height="540" />
            </clipPath>

            {/* Right side of capsule: sleek dark studio ribbon + mint/white mixture typography */}
            <clipPath id={rightClipId}>
              <rect x={centerX} y="-40" width="940" height="540" />
            </clipPath>

            {/* Inner clip guarantee so bars stay strictly inside the capsule */}
            <clipPath id={capsuleInnerClipId}>
              <rect
                x={centerX - capsuleW / 2 + 4}
                y={centerY - capsuleH / 2 + 4}
                width={capsuleW - 8}
                height={capsuleH - 8}
                rx={capsuleRx - 4}
              />
            </clipPath>

            {/* Green & white mixture gradient across the right ribbon typography */}
            <linearGradient
              id={ribbonTextGradId}
              gradientUnits="userSpaceOnUse"
              x1="700"
              y1="236"
              x2="1440"
              y2="316"
            >
              <stop offset="0%" stopColor="#55E8C7" />
              <stop offset="28%" stopColor="#FFFFFF" />
              <stop offset="56%" stopColor="#7EEDD5" />
              <stop offset="80%" stopColor="#FFFFFF" />
              <stop offset="100%" stopColor="#55E8C7" />
            </linearGradient>

            <linearGradient id={capsuleGradId} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#E9FDF7" />
              <stop offset="55%" stopColor="#B8F7E6" />
              <stop offset="100%" stopColor="#62E8C5" />
            </linearGradient>

            <filter id={ribbonShadowId} x="-15%" y="-35%" width="130%" height="180%">
              <feDropShadow
                dx="0"
                dy="6"
                stdDeviation="10"
                floodColor="#55E8C7"
                floodOpacity="0.14"
              />
            </filter>

            <filter id={capsuleShadowId} x="-25%" y="-35%" width="150%" height="180%">
              <feDropShadow
                dx="0"
                dy="10"
                stdDeviation="12"
                floodColor="#55E8C7"
                floodOpacity="0.22"
              />
            </filter>
          </defs>

          {/* Hidden single-cycle text measurement node */}
          <text
            ref={measureTextRef}
            x="0"
            y="-999"
            opacity="0"
            aria-hidden="true"
            style={{
              fontFamily: "'Manrope', sans-serif",
              fontSize: "12px",
              fontWeight: 700,
              letterSpacing: "0.09em",
            }}
          >
            <PhraseCycle suffix="measure" />
          </text>

          {/* LEFT SIDE: Soft muted grey looping typography curving into the audio capsule */}
          <g clipPath={`url(#${leftClipId})`}>
            <text
              style={{
                fontFamily: "'Manrope', sans-serif",
                fontSize: "12px",
                fontWeight: 700,
                letterSpacing: "0.09em",
              }}
              dy="4.5"
            >
              <textPath
                ref={leftTextPathRef}
                href={`#${textPathId}`}
                startOffset="0"
                method="align"
                spacing="auto"
              >
                <PhraseCycle suffix="l1" muted />
                <PhraseCycle suffix="l2" muted />
                <PhraseCycle suffix="l3" muted />
                <PhraseCycle suffix="l4" muted />
                <PhraseCycle suffix="l5" muted />
                <PhraseCycle suffix="l6" muted />
              </textPath>
            </text>
          </g>

          {/* RIGHT SIDE: Deep black curved ribbon with subtle mint border + green/white mixture text */}
          <g clipPath={`url(#${rightClipId})`}>
            {/* Crisp mint outer border line so the black ribbon separates cleanly from black bg */}
            <use
              href={`#${ribbonPathId}`}
              fill="none"
              stroke="#55E8C7"
              strokeOpacity="0.38"
              strokeWidth="38"
              strokeLinecap="round"
            />

            {/* Main deep black curved ribbon (#080808) */}
            <use
              href={`#${ribbonPathId}`}
              fill="none"
              stroke="#080808"
              strokeWidth="35"
              strokeLinecap="round"
              filter={`url(#${ribbonShadowId})`}
            />

            {/* Green & white mixture typography flowing along the ribbon */}
            <text
              style={{
                fontFamily: "'Manrope', sans-serif",
                fontSize: "12px",
                fontWeight: 700,
                letterSpacing: "0.09em",
              }}
              dy="4.5"
            >
              <textPath
                ref={rightTextPathRef}
                href={`#${textPathId}`}
                startOffset="0"
                method="align"
                spacing="auto"
              >
                <PhraseCycle suffix="r1" gradientId={ribbonTextGradId} />
                <PhraseCycle suffix="r2" gradientId={ribbonTextGradId} />
                <PhraseCycle suffix="r3" gradientId={ribbonTextGradId} />
                <PhraseCycle suffix="r4" gradientId={ribbonTextGradId} />
                <PhraseCycle suffix="r5" gradientId={ribbonTextGradId} />
                <PhraseCycle suffix="r6" gradientId={ribbonTextGradId} />
              </textPath>
            </text>
          </g>

          {/* CENTERPIECE: Clean Rounded Mint Audio Waveform Capsule */}
          <g
            ref={capsuleGroupRef}
            filter={`url(#${capsuleShadowId})`}
            className="cursor-pointer"
          >
            {/* Outer mint halo ring so black pill outline reads sharply on black bg */}
            <rect
              x={centerX - capsuleW / 2 - 2}
              y={centerY - capsuleH / 2 - 2}
              width={capsuleW + 4}
              height={capsuleH + 4}
              rx={capsuleRx + 2}
              fill="none"
              stroke="#55E8C7"
              strokeOpacity="0.45"
              strokeWidth="1.5"
            />

            {/* Outer capsule body: Mint fill + crisp #080808 black outline */}
            <rect
              x={centerX - capsuleW / 2}
              y={centerY - capsuleH / 2}
              width={capsuleW}
              height={capsuleH}
              rx={capsuleRx}
              fill={`url(#${capsuleGradId})`}
              stroke="#080808"
              strokeWidth="3"
            />

            {/* Animated black vertical waveform bars clipped strictly inside the capsule */}
            <g clipPath={`url(#${capsuleInnerClipId})`}>
              {WAVEFORM_BARS.map((bar, idx) => {
                const initH = (bar.minH + bar.maxH) / 2;
                return (
                  <rect
                    key={idx}
                    ref={(el) => {
                      barRefs.current[idx] = el;
                    }}
                    x={startBarX + idx * barGap}
                    y={centerY - initH / 2}
                    width={barWidth}
                    height={initH}
                    rx={barWidth / 2}
                    fill="#080808"
                  />
                );
              })}
            </g>
          </g>
        </svg>
      </div>
    </div>
  );
}

export default CurvedAudioMarquee;
