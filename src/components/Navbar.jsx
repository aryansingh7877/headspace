import React from 'react'

export default function Navbar() {
  return (
    <header className="w-full relative z-30 pt-4 sm:pt-6 lg:pt-8 px-4 sm:px-8 md:px-12 lg:px-16 max-w-[1440px] mx-auto">
      <nav className="w-full flex items-center justify-between" aria-label="Main Navigation">
        {/* Left Side: HEADSPACE wordmark */}
        <div className="flex items-center anim-wordmark">
          <a
            href="/"
            className="group inline-flex items-baseline focus:outline-none focus-visible:ring-2 focus-visible:ring-[#111111] rounded-sm"
            aria-label="HEADSPACE Homepage"
          >
            <span className="font-extrabold text-lg sm:text-2xl md:text-3xl lg:text-[2rem] tracking-[-0.035em] text-[#111111] font-manrope">
              HEADSPACE
            </span>
            {/* Small black accent dot after the wordmark */}
            <span
              className="inline-block w-1.5 sm:w-2 lg:w-2.5 h-1.5 sm:h-2 lg:h-2.5 rounded-full bg-[#111111] ml-1 sm:ml-1.5 transform transition-transform group-hover:scale-125 duration-300 align-baseline"
              aria-hidden="true"
            />
          </a>
        </div>

        {/* Right Side: Two official logos side by side */}
        <div className="flex items-center gap-2.5 sm:gap-4 lg:gap-5 shrink-0">
          {/* 1. College official logo (BMS Institute of Technology & Management) */}
          <div className="flex items-center justify-center transition-transform hover:scale-105 duration-300 anim-logo-1">
            <img
              src="/assets/college-logo.png"
              alt="BMS Institute of Technology & Management Official College Logo"
              width="56"
              height="56"
              className="w-7 h-7 sm:w-9 sm:h-9 md:w-11 md:h-11 lg:w-14 lg:h-14 object-contain drop-shadow-sm select-none"
              loading="eager"
            />
          </div>

          {/* 2. Official HEADSPACE club logo */}
          <div className="flex items-center justify-center transition-transform hover:scale-105 duration-300 anim-logo-2">
            <img
              src="/assets/headspace-club-logo.png"
              alt="HEADSPACE Official Club Logo"
              width="56"
              height="56"
              className="w-7 h-7 sm:w-9 sm:h-9 md:w-11 md:h-11 lg:w-14 lg:h-14 object-contain drop-shadow-sm select-none"
              loading="eager"
            />
          </div>
        </div>
      </nav>
    </header>
  )
}
