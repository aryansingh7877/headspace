import React from 'react'

export default function HeroSection() {
  return (
    <section className="relative w-full flex-1 flex flex-col justify-end sm:justify-between px-5 sm:px-8 md:px-12 lg:px-16 max-w-[1440px] mx-auto z-20 pt-24 sm:pt-8 pb-6 sm:pb-8 lg:pb-10">
      
      {/* Editorial Content: Senior-crafted typographic hierarchy with balanced line gaps and calibrated pixel sizing */}
      <div className="w-full lg:w-[44%] xl:w-[40%] max-w-md lg:max-w-[440px] xl:max-w-[470px] z-20 flex flex-col justify-center mt-auto sm:my-auto py-3 sm:py-5">
        
        {/* Eyebrow text */}
        <div className="mb-2.5 sm:mb-4 anim-eyebrow">
          <div className="inline-flex items-center gap-2 max-w-full">
            <span className="w-1.5 h-1.5 rounded-full bg-[#111111] shrink-0" aria-hidden="true" />
            <span className="text-[10.5px] sm:text-xs font-bold tracking-[0.16em] sm:tracking-[0.22em] uppercase text-[#111111]/85 font-manrope">
              THE PODCAST & CONVERSATION CLUB
            </span>
          </div>
        </div>

        {/* Main Headline: Increased line gap (leading-1.22 - 1.25) & calibrated pixel scale for pristine legibility */}
        <h1 className="text-[1.85rem] sm:text-[2rem] md:text-[2.25rem] lg:text-[2.45rem] xl:text-[2.65rem] 2xl:text-[3.1rem] font-extrabold tracking-[-0.03em] leading-[1.16] sm:leading-[1.22] lg:leading-[1.25] text-[#111111] mb-3.5 sm:mb-5 font-manrope">
          <span className="block">Curious</span>
          <span className="block">minds. Real</span>
          <span className="block">conversations.</span>
        </h1>

        {/* Supporting Description */}
        <p className="text-[13px] sm:text-sm md:text-[15px] text-[#111111]/75 font-normal leading-relaxed max-w-sm sm:max-w-md mb-5 sm:mb-7 font-manrope anim-description">
          A space for ideas, voices and perspectives that make an impact.
        </p>

        {/* CTA Button */}
        <div className="anim-cta">
          <a
            href="#about"
            onClick={(e) => {
              e.preventDefault()
              const target = document.getElementById('about')
              if (!target) return
              const scroller = document.querySelector('.ffm-page')
              if (scroller) {
                const top =
                  scroller.scrollTop +
                  (target.getBoundingClientRect().top - scroller.getBoundingClientRect().top)
                scroller.scrollTo({ top: Math.max(0, top), behavior: 'smooth' })
              } else {
                target.scrollIntoView({ behavior: 'smooth', block: 'start' })
              }
            }}
            className="inline-flex items-center gap-2.5 bg-[#111111] text-[#FFFFFF] font-bold text-xs sm:text-sm px-6 sm:px-7 py-3 sm:py-3.5 rounded-full shadow-md shadow-black/10 hover:shadow-xl hover:shadow-black/20 hover:scale-[1.03] active:scale-[0.98] group cursor-pointer transition-all duration-300 font-manrope"
          >
            <span>EXPLORE HEADSPACE</span>
            <span
              className="inline-block transform transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-0.5 text-sm sm:text-base leading-none"
              aria-hidden="true"
            >
              ↗
            </span>
          </a>
        </div>
      </div>

      {/* BOTTOM DETAIL: Subtly placed at bottom-left */}
      <div className="pt-4 sm:pt-6 pb-1 flex items-center gap-2.5 sm:gap-3.5 z-20 anim-bottom-detail max-w-full">
        <div className="w-6 sm:w-12 h-[1.5px] bg-[#111111]/80 shrink-0" aria-hidden="true" />
        <span className="min-w-0 text-[10px] sm:text-[13px] font-semibold tracking-[0.11em] sm:tracking-[0.16em] uppercase text-[#111111]/85 font-manrope leading-snug">
          CURIOUS MINDS. REAL IMPACT. EFFECTIVE COMMUNICATION.
        </span>
      </div>
    </section>
  )
}
