"use client"

import React from "react"
import { motion } from "framer-motion"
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
    imageSrc: "/principal_hd.jpg",
    fallbackSrc: "/principle.jpg",
  },
  {
    id: "hod",
    name: "Dr. M. Sridevi",
    designation: "Head of Department — MCA",
    institution: "BMS Institute of Technology & Management",
    quote:
      "HEADSPACE is more than just a club; it is a space where ideas find their voice and creativity meets collaboration. Through conversations, podcasts, events, and student-led initiatives, it encourages learners to think differently, build confidence, and discover their potential. I look forward to seeing HEADSPACE inspire more students to share perspectives, embrace new ideas, and create meaningful impact.",
    imageSrc: "/hod_hd.jpg",
    fallbackSrc: "/hodmam.jpg",
  },
]

export default function LeadershipSection() {
  return (
    <section
      id="leadership"
      className="relative w-full py-16 sm:py-20 lg:py-24 font-manrope text-[#080C0A] overflow-hidden selection:bg-[#101413] selection:text-[#58E8C5]"
      style={{
        background:
          "linear-gradient(180deg, #F5FFFC 0%, #effcf8 26%, #e6f7f2 55%, #effcf8 82%, #F5FFFC 100%)",
      }}
    >
      {/* Subtle Ambient Mint Glow in the Background — feathered cleanly at top & bottom */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[540px] z-0"
        style={{
          background:
            "radial-gradient(ellipse 65% 50% at 50% 34%, rgba(88, 232, 197, 0.24) 0%, transparent 80%)",
          maskImage: "linear-gradient(to bottom, transparent 0%, black 32%, black 76%, transparent 100%)",
          WebkitMaskImage: "linear-gradient(to bottom, transparent 0%, black 32%, black 76%, transparent 100%)",
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-5xl mx-auto px-5 sm:px-8 md:px-10">
        {/* ========================================================================= */}
        {/* SECTION HEADER: Clean, Editorial, Minimal                                 */}
        {/* ========================================================================= */}
        <div className="text-left mb-10 sm:mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#062A24]/5 border border-[#062A24]/10 mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-[#58E8C5] shadow-[0_0_8px_#58E8C5]" />
            <span className="text-[11px] font-mono font-bold tracking-[0.2em] uppercase text-[#062A24]">
              LEADERSHIP & GUIDANCE
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-[42px] font-extrabold tracking-[-0.03em] text-[#080C0A] leading-[1.15]">
            The Voices Behind Our Vision<span className="text-[#58E8C5]">.</span>
          </h2>

          <p className="text-sm sm:text-base text-[#080C0A]/70 font-normal leading-relaxed mt-2 max-w-2xl">
            Every meaningful student initiative grows with the encouragement of those who believe in the power of ideas.
          </p>
        </div>

        {/* ========================================================================= */}
        {/* TESTIMONIAL CARDS: Inspired by modern dark bento editorial card           */}
        {/* ========================================================================= */}
        <div className="space-y-8 sm:space-y-10 w-full">
          {LEADERS.map((leader) => (
            <motion.article
              key={leader.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="relative rounded-3xl bg-[#0f1413] text-white border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.18)] overflow-hidden p-6 sm:p-8 md:p-10 transition-all duration-300 hover:border-[#58E8C5]/30 group"
            >
              {/* Subtle background ambient glow inside the card */}
              <div
                className="absolute top-0 right-0 w-80 h-80 bg-[#58E8C5]/5 rounded-full blur-3xl pointer-events-none"
                aria-hidden="true"
              />

              <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center gap-6 sm:gap-8 md:gap-10">
                
                {/* Left: Clean, Elevated Portrait with subtle framed container */}
                <div className="relative shrink-0 flex items-center justify-center">
                  {/* Bento subtle backdrop tiles behind avatar */}
                  <div className="relative p-2 rounded-2xl bg-white/[0.03] border border-white/5">
                    <div className="relative w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32 rounded-xl overflow-hidden shadow-2xl bg-[#062A24] ring-1 ring-white/15">
                      <img
                        src={leader.imageSrc}
                        alt={`${leader.name} — ${leader.designation}`}
                        onError={(e) => {
                          const target = e.currentTarget
                          if (target.src !== leader.fallbackSrc) {
                            target.src = leader.fallbackSrc
                          }
                        }}
                        className="w-full h-full object-cover object-top filter brightness-[1.02] contrast-[1.03] transition-transform duration-500 group-hover:scale-105"
                        loading="lazy"
                      />
                    </div>
                  </div>
                </div>

                {/* Right: Editorial Quote + Clean Signature */}
                <div className="flex-1 min-w-0 text-left">
                  {/* Elegant Quote Icon */}
                  <Quote className="w-7 h-7 sm:w-8 sm:h-8 text-[#58E8C5] fill-[#58E8C5]/20 rotate-180 mb-3 opacity-90" />

                  {/* Quote text with generous line gaps & clean typography */}
                  <blockquote className="text-[14.5px] sm:text-base md:text-[16.5px] text-white/95 font-normal leading-[1.8] sm:leading-[1.85] font-manrope">
                    “{leader.quote}”
                  </blockquote>

                  {/* Clean Author Attribution (No cluttered badges or redundant tags) */}
                  <div className="mt-5 sm:mt-6 pt-4 border-t border-white/10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                    <div>
                      <h3 className="text-base sm:text-lg font-bold text-white tracking-tight">
                        {leader.name}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#58E8C5] font-medium">
                        {leader.designation} · {leader.institution}
                      </p>
                    </div>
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
