"use client"

import React from "react"
import { motion } from "framer-motion"
import { ArrowUp, Sparkles, Youtube, Instagram, Linkedin, Mail, MapPin, Radio, Heart } from "lucide-react"

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  return (
    <footer
      id="footer"
      className="relative w-full pt-16 sm:pt-20 lg:pt-24 pb-8 sm:pb-12 font-manrope text-[#080C0A] overflow-hidden selection:bg-[#080C0A] selection:text-[#A8F0DF]"
      style={{
        background:
          "linear-gradient(180deg, #050706 0%, #0a1b16 12%, #184237 28%, #56bca4 55%, #A8F0DF 80%, #A8F0DF 100%)",
      }}
    >
      {/* Ambient Studio Lighting Glow */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[650px] z-0"
        style={{
          background:
            "radial-gradient(ellipse 70% 50% at 50% 65%, rgba(255, 255, 255, 0.45) 0%, rgba(168, 240, 223, 0) 75%)",
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 md:px-10 flex flex-col justify-between">
        
        {/* ========================================================================= */}
        {/* 1. UPPER EDITORIAL GRID: Club Identity, Navigation, and Socials           */}
        {/* ========================================================================= */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-14 pb-12 sm:pb-16 border-b border-[#080C0A]/15">
          
          {/* Brand Col (5 cols) */}
          <div className="md:col-span-5 text-left flex flex-col justify-between">
            <div>
              {/* Logos row */}
              <div className="flex items-center gap-3.5 mb-5">
                <div className="p-2 rounded-2xl bg-white/80 backdrop-blur-md shadow-sm border border-black/5">
                  <img
                    src="/assets/headspace-club-logo.png"
                    alt="HEADSPACE Official Club Logo"
                    className="w-8 h-8 object-contain"
                  />
                </div>
                <div className="p-2 rounded-2xl bg-white/80 backdrop-blur-md shadow-sm border border-black/5">
                  <img
                    src="/assets/college-logo.png"
                    alt="BMSIT Official College Logo"
                    className="w-8 h-8 object-contain"
                  />
                </div>
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#080C0A]/10 border border-[#080C0A]/10 text-[11px] font-mono font-bold tracking-widest uppercase text-[#062A24]">
                  <Sparkles className="w-3 h-3 text-[#062A24]" />
                  <span>STUDENT INITIATIVE</span>
                </div>
              </div>

              <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#080C0A] leading-tight">
                HEADSPACE CLUB<span className="text-[#062A24]">.</span>
              </h3>

              <p className="mt-3 text-sm text-[#080C0A]/80 font-normal leading-relaxed max-w-md">
                Where curiosity finds its voice, and every conversation builds something meaningful. The official student-led creative community and podcast studio at BMSIT.
              </p>
            </div>

            {/* Institution Affiliation Badge */}
            <div className="mt-6 pt-5 border-t border-[#080C0A]/10 text-xs text-[#080C0A]/70 flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-[#062A24] shrink-0 mt-0.5" />
              <span>
                Department of Master of Computer Applications (MCA)<br />
                BMS Institute of Technology & Management, Yelahanka, Bengaluru - 560064
              </span>
            </div>
          </div>

          {/* Quick Links (3 cols) */}
          <div className="md:col-span-3 text-left">
            <h4 className="text-xs font-mono font-bold tracking-[0.2em] uppercase text-[#080C0A]/60 mb-4">
              EXPLORE
            </h4>
            <ul className="space-y-2.5 text-sm font-medium text-[#080C0A]">
              <li>
                <a href="#about" className="hover:text-[#062A24] transition-colors inline-block py-0.5 hover:translate-x-1 duration-200">
                  About Club
                </a>
              </li>
              <li>
                <a href="#podcast" className="hover:text-[#062A24] transition-colors inline-block py-0.5 hover:translate-x-1 duration-200">
                  Podcast Episodes
                </a>
              </li>
              <li>
                <a href="#gallery" className="hover:text-[#062A24] transition-colors inline-block py-0.5 hover:translate-x-1 duration-200">
                  Campus Stories & Events
                </a>
              </li>
              <li>
                <a href="#leadership" className="hover:text-[#062A24] transition-colors inline-block py-0.5 hover:translate-x-1 duration-200">
                  Leadership & Guidance
                </a>
              </li>
              <li>
                <a href="#team" className="hover:text-[#062A24] transition-colors inline-block py-0.5 hover:translate-x-1 duration-200">
                  Meet the Team
                </a>
              </li>
            </ul>
          </div>

          {/* Connect & Community (4 cols) */}
          <div className="md:col-span-4 text-left flex flex-col justify-between">
            <div>
              <h4 className="text-xs font-mono font-bold tracking-[0.2em] uppercase text-[#080C0A]/60 mb-4">
                COMMUNITY & CHANNELS
              </h4>

              <div className="flex flex-wrap gap-2.5 mb-6">
                <a
                  href="https://www.youtube.com/@HEADSPACE-BMSIT"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/80 hover:bg-white text-xs font-semibold text-[#080C0A] border border-black/5 shadow-sm transition-all hover:scale-105"
                >
                  <Youtube className="w-4 h-4 text-red-600" />
                  <span>YouTube</span>
                </a>
                <a
                  href="#podcast"
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/80 hover:bg-white text-xs font-semibold text-[#080C0A] border border-black/5 shadow-sm transition-all hover:scale-105"
                >
                  <Radio className="w-4 h-4 text-[#062A24]" />
                  <span>Episodes</span>
                </a>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/80 hover:bg-white text-xs font-semibold text-[#080C0A] border border-black/5 shadow-sm transition-all hover:scale-105"
                >
                  <Instagram className="w-4 h-4 text-pink-600" />
                  <span>Instagram</span>
                </a>
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/80 hover:bg-white text-xs font-semibold text-[#080C0A] border border-black/5 shadow-sm transition-all hover:scale-105"
                >
                  <Linkedin className="w-4 h-4 text-blue-700" />
                  <span>LinkedIn</span>
                </a>
              </div>
            </div>

            {/* Direct Email Card */}
            <div className="p-4 rounded-2xl bg-white/70 backdrop-blur-md border border-[#080C0A]/10">
              <p className="text-[11px] font-mono font-bold tracking-wider uppercase text-[#080C0A]/60">
                GOT AN IDEA OR WANT TO COLLABORATE?
              </p>
              <a
                href="mailto:headspacebmsit@gmail.com"
                className="mt-1 inline-flex items-center gap-2 text-sm font-bold text-[#080C0A] hover:text-[#062A24] transition-colors"
              >
                <Mail className="w-4 h-4 text-[#062A24]" />
                <span>headspacebmsit@gmail.com</span>
              </a>
            </div>
          </div>
        </div>

        {/* ========================================================================= */}
        {/* 2. THE CENTERPIECE: BIG HEADSPACE FOAM WINDSCREEN TYPOGRAPHY              */}
        {/* ========================================================================= */}
        <div className="relative w-full pt-10 sm:pt-14 pb-6 sm:pb-8 flex flex-col items-center justify-center">
          
          {/* Subtle Pill Tag */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#080C0A]/5 border border-[#080C0A]/10 mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-[#080C0A]" />
            <span className="text-[10px] font-mono font-bold tracking-[0.25em] uppercase text-[#080C0A]/70">
              ACOUSTIC WINDSCREEN FOAM IDENT
            </span>
          </div>

          {/* High-Resolution Macro Foam Typography Graphic */}
          <div className="relative w-full max-w-6xl mx-auto flex items-center justify-center group">
            <img
              src="/headspace_foam_banner.jpg"
              alt="HEADSPACE"
              className="w-full h-auto object-contain select-none pointer-events-none drop-shadow-[0_20px_35px_rgba(6,42,36,0.18)] transition-transform duration-500 group-hover:scale-[1.01]"
              loading="lazy"
            />
          </div>
        </div>

        {/* ========================================================================= */}
        {/* 3. BOTTOM UTILITY BAR: Copyright, Credits & Back-to-Top                   */}
        {/* ========================================================================= */}
        <div className="pt-6 border-t border-[#080C0A]/15 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#080C0A]/70">
          <div className="flex items-center gap-2">
            <span>© 2024–2026 HEADSPACE Club · BMSIT&M. All rights reserved.</span>
          </div>

          <div className="flex items-center gap-6">
            <span className="hidden sm:inline-flex items-center gap-1.5">
              <span>Crafted with</span>
              <Heart className="w-3.5 h-3.5 text-red-500 fill-red-500" />
              <span>by HEADSPACE Creative Team</span>
            </span>

            {/* Back to top button */}
            <button
              onClick={scrollToTop}
              className="inline-flex items-center gap-1.5 text-[11px] font-mono font-bold uppercase tracking-wider text-[#080C0A] bg-white/80 hover:bg-white px-3.5 py-1.5 rounded-full border border-black/10 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow cursor-pointer"
              aria-label="Scroll back to top"
            >
              <span>BACK TO TOP</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  )
}
