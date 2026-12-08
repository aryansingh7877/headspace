import React, { Suspense, lazy, useEffect, useState } from 'react'
import FolioFoldMenu from '@/components/ui/folio-fold-menu'
import HeroSection from './components/HeroSection'
import AboutSection3 from '@/components/ui/about-section'

const EpisodesSection = lazy(() => import('./components/EpisodesSection'))
const BeyondConversationsSection = lazy(() => import('./components/BeyondConversationsSection'))
const HowToGetInvitedSection = lazy(() => import('./components/HowToGetInvitedSection'))
const EventsMomentsSection = lazy(() => import('./components/EventsMomentsSection'))
const FloatingOrbitSection = lazy(() => import('./components/FloatingOrbitSection'))
const LeadershipSection = lazy(() => import('./components/LeadershipSection'))
const TeamSection = lazy(() => import('./components/TeamSection'))
const CinematicFooter = lazy(() =>
  import('@/components/ui/motion-footer').then((m) => ({ default: m.CinematicFooter }))
)
const Demo = lazy(() => import('@/components/ui/demo'))

const HEADSPACE_LINKS = [
  { label: "About Club", href: "#about" },
  { label: "Episodes", href: "#podcast" },
  { label: "Campus Stories", href: "#gallery" },
  { label: "Events & Moments", href: "#events" },
  { label: "Our Team", href: "#team" },
]

export default function App() {
  const [viewDemo, setViewDemo] = useState(false)

  // Warm up nomination modal chunk & letterhead asset during browser idle time
  useEffect(() => {
    const warmUp = () => {
      import('@/components/StudentNominationModal').catch(() => {})
      const img = new Image()
      img.src = '/optimized/bmsit-letterhead.webp'
    }
    if (typeof window.requestIdleCallback === 'function') {
      const id = window.requestIdleCallback(warmUp, { timeout: 2500 })
      return () => window.cancelIdleCallback?.(id)
    }
    const timer = window.setTimeout(warmUp, 1500)
    return () => window.clearTimeout(timer)
  }, [])

  if (viewDemo) {
    return (
      <div className="relative w-full h-screen">
        <Suspense fallback={<div className="w-full h-screen bg-[#080D0B]" />}>
          <Demo />
        </Suspense>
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
    <div className="flex items-center anim-wordmark shrink-0">
      <a
        href="/"
        className="group inline-flex items-baseline focus:outline-none focus-visible:ring-2 focus-visible:ring-[#111111] rounded-sm"
        aria-label="HEADSPACE Homepage"
      >
        <span className="font-extrabold text-base sm:text-2xl md:text-3xl tracking-[-0.035em] font-manrope">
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
    <div className="flex items-center gap-2 sm:gap-3.5 shrink-0">
      <div className="flex items-center justify-center transition-transform hover:scale-105 duration-300">
        <img
          src="/optimized/college-logo.webp"
          alt="BMS Institute of Technology & Management Official College Logo"
          width="56"
          height="56"
          className="w-7 h-7 sm:w-10 sm:h-10 md:w-12 md:h-12 lg:w-14 lg:h-14 object-contain drop-shadow-sm select-none"
          loading="eager"
          decoding="async"
        />
      </div>
      <div className="flex items-center justify-center transition-transform hover:scale-105 duration-300">
        <img
          src="/optimized/headspace-club-logo.webp"
          alt="HEADSPACE Official Club Logo"
          width="56"
          height="56"
          className="w-7 h-7 sm:w-10 sm:h-10 md:w-12 md:h-12 lg:w-14 lg:h-14 object-contain drop-shadow-sm select-none"
          loading="eager"
          decoding="async"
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
      height="100dvh"
      className="w-full"
    >
      <div className="relative w-full flex flex-col min-h-screen">
        {/* 1. HERO SECTION */}
        <div
          id="home"
          className="relative min-h-[100dvh] w-full flex flex-col justify-between overflow-x-hidden selection:bg-[#55E8C7] selection:text-[#111111] pt-14 sm:pt-16"
          style={{
            background: 'linear-gradient(180deg, #55E8C7 0%, #7eedd5 22%, #b5f5e6 55%, #dafbf1 78%, #F6F2EA 100%)',
          }}
        >
          {/* 
            STUDIO MICROPHONE
            - Attached firmly flush to the top ceiling (top: 0)
            - Scaled cleanly on mobile so it never collides with the hero eyebrow or headline
          */}
          <div className="absolute top-0 right-[-10%] sm:right-[-4%] md:right-[-2%] lg:right-[0%] xl:right-[3%] 2xl:right-[6%] h-[38vh] max-h-[340px] sm:max-h-[760px] sm:h-[60vh] md:h-[68vh] lg:h-[76vh] xl:h-[82vh] pointer-events-none select-none z-10">
            <img
              src="/optimized/microphone-studio.webp"
              alt="HEADSPACE Podcast Studio Microphone"
              width="1200"
              height="913"
              className="h-full w-auto object-contain object-top filter drop-shadow-[0_24px_48px_rgba(0,0,0,0.18)]"
              loading="eager"
              fetchPriority="high"
              decoding="async"
            />
          </div>

          {/* Hero Section — Editorial Content */}
          <HeroSection />
        </div>

        {/* 2. ABOUT & COMMUNITY SECTION WITH USER CONTENT & TEAM PHOTO */}
        <AboutSection3 />

        {/* 3–7. PROGRESSIVELY LOADED SECTIONS */}
        <Suspense fallback={<div className="w-full min-h-[40vh] bg-[#55E8C7]" />}>
          <EpisodesSection />
        </Suspense>

        <Suspense fallback={<div className="w-full min-h-[40vh] bg-[#F6F2EA]" />}>
          <BeyondConversationsSection />
        </Suspense>

        <Suspense fallback={<div className="w-full h-[270px] sm:h-[480px] bg-[#F6F2EA]" />}>
          <HowToGetInvitedSection />
        </Suspense>

        <Suspense fallback={<div className="w-full min-h-[40vh] bg-[#F6F2EA]" />}>
          <EventsMomentsSection />
        </Suspense>

        <Suspense fallback={<div className="w-full h-[600px] sm:h-[880px] bg-[#F6F2EA]" />}>
          <FloatingOrbitSection />
        </Suspense>

        <Suspense fallback={<div className="w-full min-h-[40vh] bg-[#F6F2EA]" />}>
          <LeadershipSection />
        </Suspense>

        <Suspense fallback={<div className="w-full min-h-[40vh] bg-[#080B0A]" />}>
          <TeamSection />
        </Suspense>

        <Suspense fallback={<div className="w-full min-h-[40vh] bg-[#080B0A]" />}>
          <CinematicFooter />
        </Suspense>
      </div>
    </FolioFoldMenu>
  )
}
