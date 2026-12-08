"use client"

import React, { Suspense, lazy, useState } from "react"
import { motion } from "framer-motion"
import TeamLanyardRail, { type LanyardMember } from "@/components/ui/team-lanyard-rail"
import { ArrowUpRight, Sparkles } from "lucide-react"

const StudentNominationModal = lazy(
  () => import("@/components/StudentNominationModal")
)

const preloadNomination = () => {
  import("@/components/StudentNominationModal").catch(() => {})
  const img = new Image()
  img.src = "/optimized/bmsit-letterhead.webp"
}

export const HEADSPACE_TEAM: LanyardMember[] = [
  {
    id: "chetan",
    name: "M. Chetan Sivaram",
    role: "President",
    team: "HEADSPACE · BMSIT",
    tone: 1, // #58E8C5 - HEADSPACE Signature Mint
    drop: 10,
    image: "/optimized/chetan_hs.webp",
    bio: "Leading the vision and creative direction of HEADSPACE. Driving conversations, student collaborations, and community initiatives across campus.",
    tags: ["President", "Founder", "Vision"],
    links: [
      { label: "LinkedIn", href: "https://linkedin.com" },
      { label: "Email", href: "mailto:headspacebmsit@gmail.com" },
    ],
  },
  {
    id: "rahul",
    name: "Rahul Jangir",
    role: "General Secretary",
    team: "HEADSPACE · BMSIT",
    tone: 2, // #10B981 - Emerald Green
    drop: 22,
    image: "/optimized/rahul_hs.webp",
    bio: "Orchestrating club operations, event planning, and institutional coordination. Keeping the engine running behind every episode and meet.",
    tags: ["General Secretary", "Operations", "Coordination"],
    links: [
      { label: "LinkedIn", href: "https://linkedin.com" },
      { label: "Email", href: "mailto:headspacebmsit@gmail.com" },
    ],
  },
  {
    id: "srigouri",
    name: "Srigouri R. Nadig",
    role: "Treasurer",
    team: "HEADSPACE · BMSIT",
    tone: 3, // #F59E0B - Warm Amber
    drop: 5,
    image: "/optimized/srigouri.webp",
    bio: "Managing financial logistics, sponsorship budgets, and resource allocation to turn creative ideas into impactful campus productions.",
    tags: ["Treasurer", "Finance", "Strategy"],
    links: [
      { label: "LinkedIn", href: "https://linkedin.com" },
      { label: "Email", href: "mailto:headspacebmsit@gmail.com" },
    ],
  },
  {
    id: "aryan",
    name: "Aryan Singh",
    role: "Media Head",
    team: "HEADSPACE · BMSIT",
    tone: 4, // #8B5CF6 - Vivid Purple
    drop: 18,
    image: "/optimized/aryansinghpic.webp",
    bio: "Directing visual storytelling, video production, photography, and brand presence across digital platforms and live stage setups.",
    tags: ["Media Head", "Production", "Visuals"],
    links: [
      { label: "Portfolio", href: "#" },
      { label: "Email", href: "mailto:headspacebmsit@gmail.com" },
    ],
  },
  {
    id: "rohini",
    name: "C. Rohini",
    role: "Podcast In-charge",
    team: "HEADSPACE · BMSIT",
    tone: 5, // #F43F5E - Coral Rose
    drop: 8,
    image: "/optimized/rohinipic.webp",
    bio: "Curating episode themes, scripting thought-provoking dialogues, and mentoring student hosts in the studio mic booth.",
    tags: ["Podcast", "Host", "Content"],
    links: [
      { label: "Episodes", href: "#podcast" },
      { label: "Email", href: "mailto:headspacebmsit@gmail.com" },
    ],
  },
]

export default function TeamSection() {
  const [isNominationOpen, setIsNominationOpen] = useState(false)

  return (
    <section
      id="team"
      data-nav-theme="dark"
      className="dark relative w-full pt-24 pb-4 sm:pt-40 sm:pb-5 lg:pt-52 lg:pb-6 font-manrope text-white overflow-hidden selection:bg-[#58E8C5] selection:text-[#080C0A]"
      style={{
        background:
          "linear-gradient(180deg, #4BDAB6 0%, #39BA9A 10%, #24856D 20%, #164F40 30%, #0D2B23 40%, #081612 48%, #080B0A 56%, #050706 100%)",
      }}
    >
      {/* Visual Transition Glow from light mint into dark metallic studio stage */}
      <div
        className="pointer-events-none absolute inset-x-0 top-24 h-[520px] z-0"
        style={{
          background:
            "radial-gradient(ellipse 62% 38% at 50% 42%, rgba(88, 232, 197, 0.16) 0%, transparent 75%)",
          maskImage: "linear-gradient(to bottom, transparent 0%, black 35%, black 80%, transparent 100%)",
          WebkitMaskImage: "linear-gradient(to bottom, transparent 0%, black 35%, black 80%, transparent 100%)",
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8">
        {/* ========================================================================= */}
        {/* SECTION HEADER: Editorial, Elevated & Clean                               */}
        {/* ========================================================================= */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="text-center max-w-3xl mx-auto mb-6 sm:mb-8"
        >
          {/* Eyebrow Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#58E8C5]/10 border border-[#58E8C5]/20 mb-4 backdrop-blur-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-[#58E8C5] shadow-[0_0_8px_#58E8C5]" />
            <span className="text-[11px] font-mono font-bold tracking-[0.22em] uppercase text-[#58E8C5]">
              MEET THE PEOPLE BEHIND THE VOICE
            </span>
          </div>

          {/* Main Heading */}
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-[-0.035em] text-white leading-[1.12]">
            The Minds Behind HEADSPACE<span className="text-[#58E8C5]">.</span>
          </h2>

          {/* Supporting Text */}
          <p className="text-sm sm:text-base text-white/70 font-normal leading-relaxed mt-3 max-w-xl mx-auto">
            Five individuals. One shared vision. Building a space where curiosity finds its voice and ideas create impact.
          </p>
        </motion.div>

        {/* ========================================================================= */}
        {/* INTERACTIVE HANGING ID CARDS RAIL                                         */}
        {/* ========================================================================= */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-30px" }}
          transition={{ duration: 0.6, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="relative w-full"
        >
          <TeamLanyardRail
            items={HEADSPACE_TEAM}
            autoplay={!isNominationOpen}
            interval={3200}
            className="bg-transparent"
            caption="Hover or swipe along the rail to meet our team. Pull any card down or click to flip."
            action={
              <div className="flex items-center gap-3 mt-1">
                <button
                  type="button"
                  onPointerEnter={preloadNomination}
                  onTouchStart={preloadNomination}
                  onFocus={preloadNomination}
                  onClick={() => setIsNominationOpen(true)}
                  className="inline-flex items-center gap-2 rounded-full bg-white text-[#080C0A] hover:bg-[#58E8C5] px-5 py-2.5 text-xs font-mono font-bold uppercase tracking-wider shadow-lg transition-all duration-300 hover:scale-[1.03] active:scale-[0.98] cursor-pointer"
                >
                  <Sparkles className="w-3.5 h-3.5 text-[#062A24]" />
                  <span>Join The HEADSPACE Crew</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            }
          />
        </motion.div>
      </div>

      {/* Official HeadSpace Club Student Nomination Form Modal */}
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
