"use client"

import React from "react"
import { motion, useReducedMotion } from "framer-motion"
import { Quote } from "lucide-react"

interface LeaderProfile {
  id: string
  name: string
  designation: string
  institution: string
  quote: string
  imageSrc: string
  fallbackSrc: string
}

const LEADERS: LeaderProfile[] = [
  {
    id: "principal",
    name: "Dr. Sanjay H. A.",
    designation: "Principal",
    institution: "BMS Institute of Technology & Management",
    quote:
      "Clubs like HEADSPACE play an important role in shaping well-rounded individuals. They provide students with a platform to explore ideas, express themselves, collaborate, and develop leadership beyond the classroom. I am pleased to see students taking initiatives that transform curiosity into meaningful experiences. My best wishes to the HEADSPACE team for creating an environment where young minds can learn, connect, and grow.",
    imageSrc: "/optimized/principal_hd.webp",
    fallbackSrc: "/principle.jpg",
  },
  {
    id: "hod",
    name: "Dr. M. Sridevi",
    designation: "Head of Department — MCA · Chief Coordinator of Club",
    institution: "BMS Institute of Technology & Management",
    quote:
      "HEADSPACE is more than just a club; it is a space where ideas find their voice and creativity meets collaboration. Through conversations, podcasts, events, and student-led initiatives, it encourages learners to think differently, build confidence, and discover their potential. I look forward to seeing HEADSPACE inspire more students to share perspectives, embrace new ideas, and create meaningful impact.",
    imageSrc: "/optimized/hod_new.webp",
    fallbackSrc: "/hod_hd.jpg",
  },
]

function CurvedGradientEdge({ side }: { side: "left" | "right" }) {
  const isLeft = side === "left"
  const gradId = `hs-curve-grad-${side}`
  const glowGradId = `hs-curve-glow-${side}`
  const blurId = `hs-curve-blur-${side}`

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-y-0 ${
        isLeft ? "left-0" : "right-0"
      } z-[1] w-[72px] sm:w-[210px] md:w-[270px] lg:w-[330px] xl:w-[370px] overflow-hidden`}
    >
      <svg
        viewBox="0 0 360 900"
        preserveAspectRatio="none"
        className="w-full h-full block hs-aurora-drift"
        style={{ transform: isLeft ? "none" : "scaleX(-1)" }}
      >
        <defs>
          {/* Pure Headspace gradient: warm beige -> soft sage mist -> airy mint -> signature #55E8C7 -> emerald */}
          <linearGradient id={gradId} x1="0%" y1="0%" x2="88%" y2="100%">
            <stop offset="0%" stopColor="#F6F2EA" stopOpacity="0.08" />
            <stop offset="20%" stopColor="#E4F4EC" stopOpacity="0.8" />
            <stop offset="46%" stopColor="#B8F2E1" stopOpacity="0.9" />
            <stop offset="70%" stopColor="#77EBD0" stopOpacity="0.94" />
            <stop offset="88%" stopColor="#55E8C7" stopOpacity="0.98" />
            <stop offset="100%" stopColor="#35CFA9" stopOpacity="1" />
          </linearGradient>

          {/* Softer extended mint-sage aurora glow tracing behind the concave curve */}
          <linearGradient id={glowGradId} x1="0%" y1="10%" x2="100%" y2="95%">
            <stop offset="0%" stopColor="#EBF5EE" stopOpacity="0" />
            <stop offset="32%" stopColor="#C1F2E3" stopOpacity="0.52" />
            <stop offset="66%" stopColor="#78EBD0" stopOpacity="0.56" />
            <stop offset="100%" stopColor="#4BDAB6" stopOpacity="0.72" />
          </linearGradient>

          <filter id={blurId} x="-35%" y="-15%" width="170%" height="130%">
            <feGaussianBlur stdDeviation="28" />
          </filter>
        </defs>

        {/* Soft diffused outer aura following the concave parabolic curve */}
        <path
          d="M 0 0 L 295 0 Q 110 450 325 900 L 0 900 Z"
          fill={`url(#${glowGradId})`}
          filter={`url(#${blurId})`}
        />

        {/* Main silky concave curved gradient ribbon (zero vertical lines) */}
        <path
          d="M 0 0 L 235 0 Q 68 450 268 900 L 0 900 Z"
          fill={`url(#${gradId})`}
          style={{ filter: "blur(8px)" }}
        />

        {/* Delicate luminous sheen hugging the graceful curve contour */}
        <path
          d="M 235 0 Q 68 450 268 900"
          fill="none"
          stroke="rgba(255, 252, 248, 0.55)"
          strokeWidth="2.5"
          style={{ filter: "blur(3px)" }}
        />
      </svg>
    </div>
  )
}

export default function LeadershipSection() {
  const prefersReducedMotion = useReducedMotion()

  return (
    <section
      id="leadership"
      aria-labelledby="leadership-heading"
      className="relative w-full pt-16 sm:pt-20 pb-20 sm:pb-24 lg:pb-28 font-manrope text-[#080C0A] overflow-hidden selection:bg-[#101613] selection:text-[#58E8C5]"
      style={{
        background:
          "linear-gradient(180deg, #F6F2EA 0%, #F3F4EC 34%, #E4F4EC 58%, #B9EEE0 79%, #73E9CD 91%, #4BDAB6 100%)",
      }}
    >
      <style>{`
        @keyframes hs-aurora-breathe {
          0% { opacity: 0.9; }
          100% { opacity: 1; }
        }
        .hs-aurora-drift {
          animation: hs-aurora-breathe 10s ease-in-out infinite alternate;
        }
        @media (prefers-reduced-motion: reduce) {
          .hs-aurora-drift {
            animation: none !important;
          }
        }
      `}</style>

      {/* Left & Right Smooth Concave Curved Gradient Waves (replaces vertical lining) */}
      <CurvedGradientEdge side="left" />
      <CurvedGradientEdge side="right" />

      {/* Soft Sage-Mint Horizon Wash curving gently behind the lower half */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-[18%] h-[46%] z-[1] blur-3xl opacity-80"
        style={{
          background:
            "radial-gradient(ellipse 92% 72% at 50% 58%, rgba(173, 242, 223, 0.56) 0%, rgba(212, 246, 235, 0.34) 48%, transparent 78%)",
        }}
      />

      {/* Luminous Left & Right Lower Headspace Emerald-Mint Glow Blooms */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 -bottom-24 w-[480px] h-[360px] rounded-full blur-3xl z-[1] opacity-80"
        style={{
          background:
            "radial-gradient(circle, rgba(36, 185, 138, 0.62) 0%, rgba(85, 232, 199, 0.34) 52%, transparent 78%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -bottom-24 w-[480px] h-[360px] rounded-full blur-3xl z-[1] opacity-80"
        style={{
          background:
            "radial-gradient(circle, rgba(36, 185, 138, 0.62) 0%, rgba(85, 232, 199, 0.34) 52%, transparent 78%)",
        }}
      />

      {/* Seamless Top Feather blending invisibly into #F6F2EA Orbit section above */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-24 z-[2]"
        style={{
          background:
            "linear-gradient(180deg, #F6F2EA 0%, rgba(246,242,234,0.85) 38%, rgba(246,242,234,0) 100%)",
        }}
      />

      {/* Seamless Bottom Gradient Bridge melting smoothly into TeamSection (#4BDAB6) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-32 sm:h-36 z-[2]"
        style={{
          background:
            "linear-gradient(180deg, rgba(75,218,182,0) 0%, rgba(75,218,182,0.5) 54%, #4BDAB6 100%)",
        }}
      />

      {/* ===================================================================== */}
      {/* CENTRAL CONTENT CONTAINER — COMPACT VERTICAL RHYTHM, PREMIUM WIDTH    */}
      {/* ===================================================================== */}
      <div className="relative z-10 max-w-5xl mx-auto px-5 sm:px-8 md:px-10">
        {/* Clean Vertical Left-Aligned Editorial Header */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="text-left mb-7 sm:mb-9"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#062A24]/5 border border-[#062A24]/15 mb-3 backdrop-blur-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-[#24B98A] shadow-[0_0_8px_#24B98A]" />
            <span className="text-[10.5px] font-mono font-bold tracking-[0.2em] uppercase text-[#062A24]">
              LEADERSHIP &amp; GUIDANCE
            </span>
          </div>

          <h2
            id="leadership-heading"
            className="text-2xl sm:text-3xl md:text-[38px] lg:text-[42px] font-extrabold tracking-[-0.03em] text-[#080C0A] leading-[1.12]"
          >
            The Voices Behind Our Vision<span className="text-[#24B98A]">.</span>
          </h2>

          <p className="text-xs sm:text-sm md:text-[15px] text-[#080C0A]/70 font-normal leading-relaxed mt-2 max-w-2xl">
            Every meaningful student initiative grows with the encouragement of those who believe in the power of ideas.
          </p>
        </motion.div>

        {/* =================================================================== */}
        {/* TWO VERTICAL STACKED TESTIMONIAL CARDS — SLEEK COMPACT HEIGHT       */}
        {/* =================================================================== */}
        <div className="flex flex-col gap-5 sm:gap-6 w-full">
          {LEADERS.map((leader, index) => (
            <motion.article
              key={leader.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.55,
                delay: prefersReducedMotion ? 0 : index * 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group relative rounded-[22px] bg-gradient-to-br from-[#0F1B17] via-[#0C1411] to-[#080E0C] text-[#F3F1E9] border border-white/15 hover:border-[#55E8C7]/55 shadow-[0_24px_60px_rgba(6,42,36,0.22),0_4px_14px_rgba(6,42,36,0.1)] hover:shadow-[0_30px_72px_rgba(6,42,36,0.3),0_0_32px_rgba(85,232,199,0.18)] p-5 sm:p-6 lg:px-9 lg:py-6 transition-all duration-300 hover:-translate-y-1 overflow-hidden"
            >
              {/* Crisp specular top edge hairline & subtle studio reflection */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#55E8C7]/45 to-transparent"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-24 -right-24 w-64 h-64 rounded-full bg-[#55E8C7]/[0.09] blur-3xl transition-opacity duration-500 group-hover:opacity-100 opacity-65"
              />

              <div className="relative z-10 flex flex-col sm:flex-row items-start sm:items-center gap-5 sm:gap-7 lg:gap-9">
                {/* LEFT SIDE: Faculty Portrait */}
                <div className="shrink-0 mx-auto sm:mx-0">
                  <div className="w-24 h-28 sm:w-28 sm:h-32 md:w-32 md:h-36 rounded-2xl overflow-hidden bg-[#103C32]/35 border border-white/15 shadow-[0_12px_28px_rgba(0,0,0,0.45)]">
                    <img
                      src={leader.imageSrc}
                      alt={`${leader.name} — ${leader.designation}`}
                      onError={(e) => {
                        const target = e.currentTarget
                        if (target.src !== leader.fallbackSrc) {
                          target.src = leader.fallbackSrc
                        }
                      }}
                      className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                      loading="lazy"
                    />
                  </div>
                </div>

                {/* RIGHT SIDE: Emerald Quote Icon, Quotation, Divider & Faculty Identity */}
                <div className="flex-1 min-w-0 text-left">
                  <Quote
                    aria-hidden="true"
                    className="w-6 h-6 sm:w-7 sm:h-7 text-[#24B98A] fill-[#24B98A]/15 rotate-180 mb-2"
                  />

                  <blockquote className="text-[13.5px] sm:text-[14.5px] lg:text-[15.5px] text-[#F3F1E9]/95 font-normal leading-[1.68] tracking-[-0.005em]">
                    “{leader.quote}”
                  </blockquote>

                  <div className="mt-4 pt-3 border-t border-white/10">
                    <h3 className="text-[15px] sm:text-base font-bold text-[#F3F1E9] tracking-tight">
                      {leader.name}
                    </h3>
                    <p className="text-xs sm:text-[13px] text-[#24B98A] font-medium mt-0.5 leading-snug flex flex-wrap items-center gap-x-2">
                      <span>{leader.designation}</span>
                      <span className="text-[#DCE9DF]/45 hidden sm:inline">·</span>
                      <span className="text-[#DCE9DF]/70 font-normal">
                        {leader.institution}
                      </span>
                    </p>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
