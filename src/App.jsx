import React, { useState } from 'react'
import FolioFoldMenu from '@/components/ui/folio-fold-menu'
import HeroSection from './components/HeroSection'
import AboutSection3 from '@/components/ui/about-section'
import EpisodesSection from './components/EpisodesSection'
import BeyondConversationsSection from './components/BeyondConversationsSection'
import HowToGetInvitedSection from './components/HowToGetInvitedSection'
import EventsMomentsSection from './components/EventsMomentsSection'
import LeadershipSection from './components/LeadershipSection'
import TeamSection from './components/TeamSection'
import { CinematicFooter } from '@/components/ui/motion-footer'
import Demo from '@/components/ui/demo'

const HEADSPACE_LINKS = [
  { label: "About Club", href: "#about" },
  { label: "Episodes", href: "#podcast" },
  { label: "Campus Stories", href: "#gallery" },
  { label: "Events & Moments", href: "#events" },
  { label: "Our Team", href: "#team" },
]

export default function App() {
  const [viewDemo, setViewDemo] = useState(false)

  if (viewDemo) {
    return (
      <div className="relative w-full h-screen">
        <Demo />
        <button
          onClick={() => setViewDemo(false)}
          className="fixed bottom-6 right-6 z-50 bg-[#111111] text-white text-xs font-bold px-4 py-2.5 rounded-full shadow-2xl hover:scale-105 active:scale-95 transition-all cursor-pointer font-manrope border border-white/20"
        >
          ← Return to HEADSPACE Hero & About
        </button>
      </div>
    )
  }

  // HEADSPACE Brand Header Item
  const BrandItem = (
    <div className="flex items-center anim-wordmark">
      <a
        href="/"
        className="group inline-flex items-baseline focus:outline-none focus-visible:ring-2 focus-visible:ring-[#111111] rounded-sm"
        aria-label="HEADSPACE Homepage"
      >
        <span className="font-extrabold text-lg sm:text-2xl md:text-3xl tracking-[-0.035em] font-manrope">
          HEADSPACE
        </span>
        <span
          className="inline-block w-1.5 sm:w-2 h-1.5 sm:h-2 rounded-full bg-current ml-1 sm:ml-1.5 transform transition-transform group-hover:scale-125 duration-300 align-baseline"
          aria-hidden="true"
        />
      </a>
    </div>
  )

  // College & Club Official Logos placed next to the Menu button
  const ActionLogos = (
    <div className="flex items-center gap-3 sm:gap-4 shrink-0">
      <div className="flex items-center justify-center transition-transform hover:scale-105 duration-300">
        <img
          src="/assets/college-logo.png"
          alt="BMS Institute of Technology & Management Official College Logo"
          width="56"
          height="56"
          className="w-9 h-9 sm:w-10 sm:h-10 md:w-12 md:h-12 lg:w-14 lg:h-14 object-contain drop-shadow-sm select-none"
          loading="eager"
        />
      </div>
      <div className="flex items-center justify-center transition-transform hover:scale-105 duration-300">
        <img
          src="/assets/headspace-club-logo.png"
          alt="HEADSPACE Official Club Logo"
          width="56"
          height="56"
          className="w-9 h-9 sm:w-10 sm:h-10 md:w-12 md:h-12 lg:w-14 lg:h-14 object-contain drop-shadow-sm select-none"
          loading="eager"
        />
      </div>
    </div>
  )

  return (
    <FolioFoldMenu
      brand={BrandItem}
      actions={ActionLogos}
      links={HEADSPACE_LINKS}
      accent="#55E8C7"
      height="100vh"
      className="w-full"
    >
      <div className="relative w-full flex flex-col min-h-screen">
        {/* 1. HERO SECTION */}
        <div
          id="home"
          className="relative min-h-screen w-full flex flex-col justify-between overflow-x-hidden selection:bg-[#55E8C7] selection:text-[#111111] pt-14 sm:pt-16"
          style={{
            background: 'linear-gradient(180deg, #55E8C7 0%, #7eedd5 22%, #b5f5e6 55%, #dafbf1 78%, #F5FFFC 100%)',
          }}
        >
          {/* 
            STUDIO MICROPHONE
            - Attached firmly flush to the top ceiling (top: 0)
            - Compulsory center-right position (right-[-4%] to xl:right-[12%])
          */}
          <div className="absolute top-0 right-[-4%] sm:right-[0%] md:right-[4%] lg:right-[8%] xl:right-[12%] h-[56vh] sm:h-[68vh] md:h-[78vh] lg:h-[86vh] max-h-[820px] pointer-events-none select-none z-10">
            <img
              src="/assets/microphone-studio.png"
              alt="HEADSPACE Podcast Studio Microphone"
              className="h-full w-auto object-contain object-top filter drop-shadow-[0_24px_48px_rgba(0,0,0,0.18)]"
              loading="eager"
            />
          </div>

          {/* Hero Section — Editorial Content */}
          <HeroSection />
        </div>

        {/* 2. ABOUT & COMMUNITY SECTION WITH USER CONTENT & TEAM PHOTO */}
        <AboutSection3 />

        {/* 3. HEADSPACE ORIGINALS — PANORAMA EPISODES SECTION */}
        <EpisodesSection />

        {/* 4. BEYOND THE CONVERSATIONS — 3D PERSPECTIVE ANIMATED SCROLL GALLERY */}
        <BeyondConversationsSection />

        {/* 4.2. HOW TO GET INVITED — CLEAN HORIZONTAL TIMELINE */}
        <HowToGetInvitedSection />

        {/* 4.5. EVENTS & MOMENTS — INTERACTIVE EDITORIAL SHOWCASE */}
        <EventsMomentsSection />

        {/* 4.8. OPPOSITE-SIDE CURVED PHOTO DIVIDER */}
        <HowToGetInvitedSection
          id="events-to-leadership-divider"
          side="left"
          imageSrc="/hs_2.jpeg"
          imageFrame={{ x: -110, y: -175, width: 1060, height: 795 }}
        />

        {/* 5. LEADERSHIP & GUIDANCE — EDITORIAL MESSAGES */}
        <LeadershipSection />

        {/* 6. MEET THE TEAM — HANGING ID CARDS LANYARD RAIL */}
        <TeamSection />

        {/* 7. FOOTER — CINEMATIC HEADSPACE STUDIO FOOTER */}
        <CinematicFooter />
      </div>
    </FolioFoldMenu>
  )
}
