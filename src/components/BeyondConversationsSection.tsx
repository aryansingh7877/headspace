"use client"

import React from "react"
import { motion } from "framer-motion"
import {
  ContainerScroll,
  ContainerSticky,
  GalleryCol,
  GalleryContainer,
} from "@/components/ui/animated-gallery"
import { ArrowRight } from "lucide-react"

// ============================================================================
// REAL HEADSPACE PHOTOGRAPHS FROM PUBLIC DIRECTORY
// ============================================================================

interface GalleryImageItem {
  src: string
  title: string
  category: string
}

// Column 1: College Events, Hackathons, Technical Workshops, Campus Activities
const COLUMN_1_IMAGES: GalleryImageItem[] = [
  {
    src: "/hs8.jpeg",
    title: "Student Presentations & Hackathons",
    category: "CAMPUS ACTIVITIES",
  },
  {
    src: "/hs_7.jpeg",
    title: "Behind The Scenes & Camera Craft",
    category: "STUDIO CRAFT",
  },
  {
    src: "/hs_6.jpeg",
    title: "Collaborative Sprints & Workshops",
    category: "TECHNICAL WORKSHOPS",
  },
  {
    src: "/hs_campus_5s.jpg",
    title: "Multidisciplinary College Events",
    category: "COLLEGE EVENTS",
  },
]

// Column 2: Podcast Recording Sessions, Guest Talks, Team Collaboration
const COLUMN_2_IMAGES: GalleryImageItem[] = [
  {
    src: "/hs_1.jpeg",
    title: "The Crew Behind The Mic",
    category: "CORE TEAM",
  },
  {
    src: "/hs_3.jpeg",
    title: "Live Studio Recording Sessions",
    category: "PODCAST PRODUCTION",
  },
  {
    src: "/hs_moment_clip3.jpg",
    title: "Industry Conversations & Open Mics",
    category: "COMMUNITY IMPACT",
  },
  {
    src: "/hs10.jpeg",
    title: "Team Ideation & Hack Days",
    category: "TEAM COLLABORATION",
  },
]

// Column 3: Competitions, Student Presentations, Audience & Community
const COLUMN_3_IMAGES: GalleryImageItem[] = [
  {
    src: "/hs9.jpeg",
    title: "Stage Keynotes & Interactive Talks",
    category: "STUDENT PRESENTATIONS",
  },
  {
    src: "/hs10.jpeg",
    title: "Packed Audiences & Live Energy",
    category: "EVENT AUDIENCES",
  },
  {
    src: "/hs_6.jpeg",
    title: "Annual Tech Festivals & Mixers",
    category: "COMPETITIONS",
  },
  {
    src: "/hs8.jpeg",
    title: "Creative Community Celebrations",
    category: "CAMPUS CELEBRATIONS",
  },
]

export default function BeyondConversationsSection() {
  return (
    <section
      id="gallery"
      className="relative w-full bg-[#F5FFFC] font-manrope text-[#080C0A] selection:bg-[#111111] selection:text-[#55E8C7]"
    >
      {/* Seamless Top Entrance Ramp from #F5FFFC (Episodes) into Hero Mint (#55E8C7) */}
      <div
        className="w-full h-24 sm:h-32 pointer-events-none"
        style={{
          background:
            "linear-gradient(180deg, #F5FFFC 0%, #e4fcf5 24%, #b5f5e6 52%, #7eedd5 78%, #55E8C7 100%)",
        }}
        aria-hidden="true"
      />

      {/* ========================================================================= */}
      {/* PERFECT FRAME STICKY SCENE (HEADER + 3D GALLERY BOUNDED WITHIN VIEWPORT)  */}
      {/* ========================================================================= */}
      <ContainerScroll className="relative h-[210vh]">
        <ContainerSticky
          className="h-screen w-full flex flex-col justify-between overflow-hidden pt-20 sm:pt-24 pb-4 sm:pb-6 px-4 sm:px-8 md:px-12 z-10"
          style={{
            background:
              "linear-gradient(180deg, #55E8C7 0%, #7eedd5 22%, #b5f5e6 55%, #dafbf1 78%, #F5FFFC 100%)",
          }}
        >
          
          {/* Top Edge Gradient Mask: Matches top Hero Mint & keeps images below navbar */}
          <div className="absolute top-0 inset-x-0 h-28 sm:h-32 bg-gradient-to-b from-[#55E8C7] via-[#6beccf]/85 to-transparent z-30 pointer-events-none" />

          {/* 1. STICKY EDITORIAL HEADER: Pinned neatly below navbar */}
          <div className="relative z-30 max-w-7xl mx-auto w-full shrink-0 text-left mb-3 sm:mb-4">
            {/* Headline & Description */}
            <div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold tracking-[-0.03em] text-[#111111] leading-[1.12]">
                Beyond the Conversations<span className="text-[#062A24]">.</span>
              </h2>
              <p className="text-xs sm:text-sm md:text-base text-[#111111]/80 font-normal leading-relaxed max-w-2xl mt-1">
                Ideas become projects. Curiosity becomes collaboration. And every moment creates a story worth sharing.
              </p>
            </div>
          </div>

          {/* 2. THE 3D PERSPECTIVE GALLERY STAGE: Dramatic 3D perspective tilt that smoothly straightens on scroll */}
          <div
            className="relative flex-1 w-full max-w-7xl mx-auto flex items-center justify-center min-h-0"
            style={{
              perspective: "1100px",
              perspectiveOrigin: "center 35%",
              transformStyle: "preserve-3d",
            }}
          >
            <GalleryContainer className="w-full h-full max-h-[68vh] sm:max-h-[72vh]">
              
              {/* COLUMN 1: The People & Activities */}
              <GalleryCol yRange={["-4%", "4%"]} className="pt-4 sm:pt-6">
                {COLUMN_1_IMAGES.map((item, index) => (
                  <div
                    key={`col1-${index}`}
                    className="group relative aspect-video w-full rounded-xl sm:rounded-2xl overflow-hidden shadow-md shadow-black/8 hover:shadow-xl hover:shadow-black/15 transition-all duration-300 border border-black/10 bg-white/50"
                  >
                    <img
                      src={item.src}
                      alt={item.title}
                      loading="lazy"
                      className="w-full h-full object-cover object-center transform transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#062A24]/85 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-2.5 sm:p-3 text-white pointer-events-none">
                      <span className="text-[9px] font-mono tracking-widest text-[#58E8C5] uppercase mb-0.5">
                        {item.category}
                      </span>
                      <p className="text-xs font-bold leading-tight line-clamp-1">
                        {item.title}
                      </p>
                    </div>
                  </div>
                ))}
              </GalleryCol>

              {/* COLUMN 2: The Process & Studio */}
              <GalleryCol yRange={["6%", "-4%"]} className="pt-0">
                {COLUMN_2_IMAGES.map((item, index) => (
                  <div
                    key={`col2-${index}`}
                    className="group relative aspect-video w-full rounded-xl sm:rounded-2xl overflow-hidden shadow-md shadow-black/8 hover:shadow-xl hover:shadow-black/15 transition-all duration-300 border border-black/10 bg-white/50"
                  >
                    <img
                      src={item.src}
                      alt={item.title}
                      loading="lazy"
                      className="w-full h-full object-cover object-center transform transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#062A24]/85 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-2.5 sm:p-3 text-white pointer-events-none">
                      <span className="text-[9px] font-mono tracking-widest text-[#58E8C5] uppercase mb-0.5">
                        {item.category}
                      </span>
                      <p className="text-xs font-bold leading-tight line-clamp-1">
                        {item.title}
                      </p>
                    </div>
                  </div>
                ))}
              </GalleryCol>

              {/* COLUMN 3: The Impact & Audiences */}
              <GalleryCol yRange={["-3%", "5%"]} className="pt-8 sm:pt-10">
                {COLUMN_3_IMAGES.map((item, index) => (
                  <div
                    key={`col3-${index}`}
                    className="group relative aspect-video w-full rounded-xl sm:rounded-2xl overflow-hidden shadow-md shadow-black/8 hover:shadow-xl hover:shadow-black/15 transition-all duration-300 border border-black/10 bg-white/50"
                  >
                    <img
                      src={item.src}
                      alt={item.title}
                      loading="lazy"
                      className="w-full h-full object-cover object-center transform transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#062A24]/85 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-2.5 sm:p-3 text-white pointer-events-none">
                      <span className="text-[9px] font-mono tracking-widest text-[#58E8C5] uppercase mb-0.5">
                        {item.category}
                      </span>
                      <p className="text-xs font-bold leading-tight line-clamp-1">
                        {item.title}
                      </p>
                    </div>
                  </div>
                ))}
              </GalleryCol>

            </GalleryContainer>
          </div>

          {/* Bottom Edge Gradient Mask */}
          <div className="absolute bottom-0 inset-x-0 h-16 sm:h-20 bg-gradient-to-t from-[#F5FFFC] via-[#F5FFFC]/90 to-transparent z-30 pointer-events-none" />
        </ContainerSticky>
      </ContainerScroll>

      {/* ========================================================================= */}
      {/* 3. SECTION FOOTER & COMMUNITY INVITATION                                   */}
      {/* ========================================================================= */}
      <div className="relative z-20 max-w-7xl mx-auto px-6 sm:px-8 md:px-12 py-14 sm:py-16 border-t border-[#080C0A]/10 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div>
          <h3 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-[#080C0A] tracking-[-0.03em]">
            Every curious mind has a home here.
          </h3>
        </div>

        <a
          href="#explore"
          className="inline-flex items-center gap-3 bg-[#101413] hover:bg-[#062A24] text-white font-manrope font-bold text-xs sm:text-sm px-7 py-3.5 sm:py-4 rounded-full shadow-lg shadow-black/15 hover:shadow-xl hover:scale-[1.03] active:scale-[0.98] transition-all duration-300 group cursor-pointer shrink-0"
        >
          <span>JOIN HEADSPACE CLUB</span>
          <ArrowRight className="w-4 h-4 text-[#58E8C5] group-hover:translate-x-1 transition-transform" />
        </a>
      </div>
    </section>
  )
}
