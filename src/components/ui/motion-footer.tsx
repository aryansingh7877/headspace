"use client";

import * as React from "react";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUp, ArrowUpRight, Headphones, Sparkles } from "lucide-react";
import { CurvedAudioMarquee } from "@/components/ui/curved-audio-marquee";
import { cn } from "@/lib/utils";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

// -------------------------------------------------------------------------
// 1. HEADSPACE CINEMATIC STUDIO STYLES
// -------------------------------------------------------------------------
const STYLES = `
.cinematic-footer-wrapper {
  font-family: 'Manrope', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
  -webkit-font-smoothing: antialiased;

  --hs-bg: #080B0A;
  --hs-mint: #62E8C5;
  --hs-turquoise: #A5F5E1;
  --hs-white: #F5F7F6;
  --hs-muted: #929B97;

  --pill-bg-1: rgba(20, 30, 27, 0.72);
  --pill-bg-2: rgba(10, 15, 13, 0.88);
  --pill-shadow: rgba(0, 0, 0, 0.55);
  --pill-highlight: rgba(165, 245, 225, 0.14);
  --pill-inset-shadow: rgba(0, 0, 0, 0.75);
  --pill-border: rgba(98, 232, 197, 0.24);

  --pill-bg-1-hover: rgba(98, 232, 197, 0.15);
  --pill-bg-2-hover: rgba(16, 28, 24, 0.92);
  --pill-border-hover: rgba(98, 232, 197, 0.58);
  --pill-shadow-hover: rgba(98, 232, 197, 0.18);
  --pill-highlight-hover: rgba(165, 245, 225, 0.28);
}

@keyframes footer-breathe {
  0% {
    transform: translate(-50%, -50%) scale(0.96);
    opacity: 0.68;
  }
  100% {
    transform: translate(-50%, -50%) scale(1.08);
    opacity: 1;
  }
}

.animate-footer-breathe {
  animation: footer-breathe 9s ease-in-out infinite alternate;
}

/* Faint studio grid texture */
.footer-bg-grid {
  background-size: 60px 60px;
  background-image:
    linear-gradient(to right, rgba(245, 247, 246, 0.036) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(245, 247, 246, 0.036) 1px, transparent 1px);
  mask-image: linear-gradient(to bottom, transparent, black 25%, black 78%, transparent);
  -webkit-mask-image: linear-gradient(to bottom, transparent, black 25%, black 78%, transparent);
}

/* Subtle cinema film grain */
.footer-film-grain {
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180' viewBox='0 0 180 180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.82' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='180' height='180' filter='url(%23n)' opacity='0.55'/%3E%3C/svg%3E");
  background-repeat: repeat;
  opacity: 0.05;
  mix-blend-mode: overlay;
  mask-image: linear-gradient(to bottom, transparent 0%, black 20%, black 100%);
  -webkit-mask-image: linear-gradient(to bottom, transparent 0%, black 20%, black 100%);
}

/* Ambient HEADSPACE mint studio lighting */
.footer-aurora {
  background: radial-gradient(
    ellipse 62% 54% at 50% 48%,
    rgba(98, 232, 197, 0.15) 0%,
    rgba(165, 245, 225, 0.07) 42%,
    transparent 74%
  );
}

/* Glass CTA & navigation pill */
.footer-glass-pill {
  background: linear-gradient(145deg, var(--pill-bg-1) 0%, var(--pill-bg-2) 100%);
  box-shadow:
    0 12px 30px -12px var(--pill-shadow),
    inset 0 1px 0 var(--pill-highlight),
    inset 0 -1px 2px var(--pill-inset-shadow);
  border: 1px solid var(--pill-border);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  transition: background 0.35s cubic-bezier(0.16, 1, 0.3, 1),
    border-color 0.35s cubic-bezier(0.16, 1, 0.3, 1),
    box-shadow 0.35s cubic-bezier(0.16, 1, 0.3, 1),
    color 0.35s cubic-bezier(0.16, 1, 0.3, 1);
}

.footer-glass-pill:hover {
  background: linear-gradient(145deg, var(--pill-bg-1-hover) 0%, var(--pill-bg-2-hover) 100%);
  border-color: var(--pill-border-hover);
  box-shadow:
    0 18px 38px -12px var(--pill-shadow-hover),
    inset 0 1px 0 var(--pill-highlight-hover);
  color: var(--hs-white);
}

/* Monumental background typography matching site Manrope + mint-white-mint gradient */
.footer-giant-bg-text {
  font-family: 'Manrope', sans-serif;
  font-size: 14vw;
  line-height: 0.88;
  font-weight: 800;
  letter-spacing: -0.04em;
  padding: 0 0.08em;
  color: transparent;
  background: linear-gradient(90deg, #55E8C7 0%, #FFFFFF 50%, #55E8C7 100%);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  mask-image: linear-gradient(180deg, rgba(0, 0, 0, 0.45) 0%, rgba(0, 0, 0, 0.24) 60%, rgba(0, 0, 0, 0.05) 100%);
  -webkit-mask-image: linear-gradient(180deg, rgba(0, 0, 0, 0.45) 0%, rgba(0, 0, 0, 0.24) 60%, rgba(0, 0, 0, 0.05) 100%);
}

/* Metallic white-to-soft-mist heading gradient */
.footer-text-glow {
  background: linear-gradient(
    180deg,
    #F5F7F6 0%,
    rgba(245, 247, 246, 0.9) 45%,
    rgba(165, 245, 225, 0.68) 100%
  );
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  filter: drop-shadow(0 0 24px rgba(98, 232, 197, 0.09));
}

@media (prefers-reduced-motion: reduce) {
  .animate-footer-breathe {
    animation: none !important;
  }

  .footer-glass-pill {
    transition: none !important;
  }
}
`;

// -------------------------------------------------------------------------
// 2. MAGNETIC BUTTON PRIMITIVE
// -------------------------------------------------------------------------
type MagneticButtonBaseProps = {
  className?: string;
  children?: React.ReactNode;
};

type MagneticAnchorProps = MagneticButtonBaseProps &
  Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, keyof MagneticButtonBaseProps> & {
    as: "a";
  };

type MagneticNativeButtonProps = MagneticButtonBaseProps &
  Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, keyof MagneticButtonBaseProps> & {
    as?: "button";
  };

export type MagneticButtonProps = MagneticAnchorProps | MagneticNativeButtonProps;

const MagneticButton = React.forwardRef<HTMLElement, MagneticButtonProps>(
  (props, forwardedRef) => {
    const { className, children, as = "button", ...rest } = props;
    const localRef = useRef<HTMLElement | null>(null);

    useEffect(() => {
      if (typeof window === "undefined") return;
      const element = localRef.current;
      if (!element) return;

      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      const hasFinePointer = window.matchMedia(
        "(hover: hover) and (pointer: fine)"
      ).matches;

      if (prefersReducedMotion || !hasFinePointer) return;

      const ctx = gsap.context(() => {
        const handleMouseMove = (e: MouseEvent) => {
          const rect = element.getBoundingClientRect();
          const halfW = rect.width / 2;
          const halfH = rect.height / 2;
          const relX = e.clientX - rect.left - halfW;
          const relY = e.clientY - rect.top - halfH;

          const clampedX = Math.max(-18, Math.min(18, relX * 0.28));
          const clampedY = Math.max(-12, Math.min(12, relY * 0.28));

          gsap.to(element, {
            x: clampedX,
            y: clampedY,
            rotationX: Math.max(-8, Math.min(8, -relY * 0.1)),
            rotationY: Math.max(-8, Math.min(8, relX * 0.08)),
            scale: 1.03,
            ease: "power2.out",
            duration: 0.35,
          });
        };

        const handleMouseLeave = () => {
          gsap.to(element, {
            x: 0,
            y: 0,
            rotationX: 0,
            rotationY: 0,
            scale: 1,
            ease: "elastic.out(1, 0.35)",
            duration: 0.9,
          });
        };

        element.addEventListener("mousemove", handleMouseMove);
        element.addEventListener("mouseleave", handleMouseLeave);

        return () => {
          element.removeEventListener("mousemove", handleMouseMove);
          element.removeEventListener("mouseleave", handleMouseLeave);
        };
      }, element);

      return () => ctx.revert();
    }, []);

    const assignRef = (node: HTMLElement | null) => {
      localRef.current = node;
      if (typeof forwardedRef === "function") {
        forwardedRef(node);
      } else if (forwardedRef) {
        (forwardedRef as React.MutableRefObject<HTMLElement | null>).current = node;
      }
    };

    const sharedClassName = cn(
      "cursor-pointer select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[#62E8C5]/70",
      className
    );

    if (as === "a") {
      return (
        <a
          ref={assignRef as React.Ref<HTMLAnchorElement>}
          className={sharedClassName}
          {...(rest as React.AnchorHTMLAttributes<HTMLAnchorElement>)}
        >
          {children}
        </a>
      );
    }

    return (
      <button
        ref={assignRef as React.Ref<HTMLButtonElement>}
        type={(rest as React.ButtonHTMLAttributes<HTMLButtonElement>).type ?? "button"}
        className={sharedClassName}
        {...(rest as React.ButtonHTMLAttributes<HTMLButtonElement>)}
      >
        {children}
      </button>
    );
  }
);
MagneticButton.displayName = "MagneticButton";

// -------------------------------------------------------------------------
// 3. MAIN CINEMATIC FOOTER COMPONENT
// -------------------------------------------------------------------------
export function CinematicFooter() {
  const footerRef = useRef<HTMLElement>(null);
  const ctaStageWrapRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const giantTextRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const subtextRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);

  const getScrollContainer = () => {
    if (typeof window === "undefined") return null;
    return (footerRef.current?.closest(".ffm-page") as HTMLElement | null) ?? null;
  };

  const smoothScrollToTarget = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    if (!href.startsWith("#")) return;
    e.preventDefault();

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const behavior: ScrollBehavior = prefersReducedMotion ? "auto" : "smooth";
    const scroller = getScrollContainer();

    if (href === "#home" || href === "#top") {
      if (scroller) {
        scroller.scrollTo({ top: 0, behavior });
      } else {
        window.scrollTo({ top: 0, behavior });
      }
      return;
    }

    const target = document.querySelector(href) as HTMLElement | null;
    if (!target) return;

    if (scroller) {
      const scrollerRect = scroller.getBoundingClientRect();
      const targetRect = target.getBoundingClientRect();
      const offsetTop = scroller.scrollTop + (targetRect.top - scrollerRect.top);
      scroller.scrollTo({ top: Math.max(0, offsetTop), behavior });
    } else {
      target.scrollIntoView({ behavior, block: "start" });
    }
  };

  const scrollToTop = () => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const behavior: ScrollBehavior = prefersReducedMotion ? "auto" : "smooth";
    const scroller = getScrollContainer();

    if (scroller) {
      scroller.scrollTo({ top: 0, behavior });
    } else {
      window.scrollTo({ top: 0, behavior });
    }
  };

  useEffect(() => {
    if (typeof window === "undefined") return;
    const footer = footerRef.current;
    const ctaStage = ctaStageWrapRef.current;
    if (!footer || !ctaStage) return;

    const scroller = footer.closest(".ffm-page") as HTMLElement | null;
    const mm = gsap.matchMedia();
    let hasRevealed = false;
    let observer: IntersectionObserver | null = null;
    let resizeObserver: ResizeObserver | null = null;

    const staggerTargets = [
      headingRef.current,
      subtextRef.current,
      ctaRef.current,
      bottomRef.current,
    ].filter((el): el is NonNullable<typeof el> => Boolean(el));

    const playStaggerReveal = () => {
      if (hasRevealed || staggerTargets.length === 0) return;
      hasRevealed = true;
      gsap.to(staggerTargets, {
        y: 0,
        opacity: 1,
        duration: 0.75,
        stagger: 0.08,
        ease: "power3.out",
        overwrite: "auto",
      });
    };

    mm.add(
      {
        reduceMotion: "(prefers-reduced-motion: reduce)",
        allowMotion: "(prefers-reduced-motion: no-preference)",
      },
      (context) => {
        const reduceMotion = context.conditions?.reduceMotion ?? false;
        const allTargets = [
          stageRef.current,
          giantTextRef.current,
          ...staggerTargets,
        ].filter((el): el is NonNullable<typeof el> => Boolean(el));

        if (reduceMotion) {
          hasRevealed = true;
          gsap.set(allTargets, {
            opacity: 1,
            y: 0,
            yPercent: 0,
            scale: 1,
            clearProps: "transform",
          });
          return;
        }

        const scrollerConfig = scroller ? { scroller } : {};

        // Subtle curtain parallax as closing dark stage enters below the wave marquee
        if (stageRef.current) {
          gsap.fromTo(
            stageRef.current,
            { y: -12 },
            {
              y: 0,
              ease: "none",
              scrollTrigger: {
                trigger: ctaStage,
                start: "top bottom",
                end: "top 18%",
                scrub: 0.5,
                ...scrollerConfig,
              },
            }
          );
        }

        // Giant HEADSPACE wordmark rising into view
        if (giantTextRef.current) {
          gsap.fromTo(
            giantTextRef.current,
            { yPercent: 20, scale: 0.9, opacity: 0.15 },
            {
              yPercent: 0,
              scale: 1,
              opacity: 1,
              ease: "power2.out",
              scrollTrigger: {
                trigger: ctaStage,
                start: "top 88%",
                end: "top 12%",
                scrub: 0.6,
                ...scrollerConfig,
              },
            }
          );
        }

        // Staggered content entrance (never trapped invisible if jumped directly)
        if (staggerTargets.length > 0) {
          gsap.set(staggerTargets, { y: 32, opacity: 0 });
          ScrollTrigger.create({
            trigger: ctaStage,
            start: "top 82%",
            once: true,
            ...scrollerConfig,
            onEnter: playStaggerReveal,
          });
        }
      }
    );

    // IntersectionObserver fallback guarantees content reveals cleanly in nested scrollers
    if (typeof IntersectionObserver !== "undefined") {
      observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) {
            playStaggerReveal();
          }
        },
        {
          root: scroller,
          threshold: 0.12,
        }
      );
      observer.observe(ctaStage);
    }

    // Keep ScrollTrigger synced if media/sections above resize after mount
    const contentRoot = scroller?.firstElementChild as HTMLElement | null;
    if (typeof ResizeObserver !== "undefined" && contentRoot) {
      let refreshFrame = 0;
      resizeObserver = new ResizeObserver(() => {
        if (refreshFrame) cancelAnimationFrame(refreshFrame);
        refreshFrame = requestAnimationFrame(() => {
          ScrollTrigger.refresh();
        });
      });
      resizeObserver.observe(contentRoot);
    }

    const refreshTimer = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 300);

    return () => {
      window.clearTimeout(refreshTimer);
      observer?.disconnect();
      resizeObserver?.disconnect();
      mm.revert();
    };
  }, []);

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: STYLES }} />

      <footer
        id="footer"
        data-nav-theme="dark"
        ref={footerRef}
        className="relative w-full flex flex-col overflow-hidden bg-[#080B0A] text-[#F5F7F6] font-manrope selection:bg-[#62E8C5] selection:text-[#080B0A] cinematic-footer-wrapper"
      >
        {/* 1. Curved Audio Wave Marquee Band (seamless #050706 -> soft mint -> #080B0A) */}
        <CurvedAudioMarquee className="relative z-20 shrink-0" />

        {/* 2. Dark Studio Closing Stage */}
        <div
          ref={ctaStageWrapRef}
          className="relative flex-1 flex flex-col justify-between min-h-[56vh] overflow-hidden bg-[#080B0A]"
        >
          {/* Subtle Top Gradient Depth */}
          <div
            className="pointer-events-none absolute inset-0 z-0"
            style={{
              background:
                "linear-gradient(180deg, #080B0A 0%, #080B0A 60%, #050807 100%)",
            }}
            aria-hidden="true"
          />

          {/* Ambient Mint Lighting */}
          <div
            className="footer-aurora pointer-events-none absolute left-1/2 top-[54%] h-[44vh] w-[80vw] -translate-x-1/2 -translate-y-1/2 animate-footer-breathe rounded-[50%] blur-[90px] z-0"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute inset-x-0 bottom-0 h-[38vh] z-0"
            style={{
              background:
                "radial-gradient(ellipse 68% 45% at 50% 100%, rgba(98, 232, 197, 0.11) 0%, transparent 75%)",
            }}
            aria-hidden="true"
          />

          {/* Faint Studio Grid & Cinema Film Grain */}
          <div
            className="footer-bg-grid pointer-events-none absolute inset-0 z-0"
            aria-hidden="true"
          />
          <div
            className="footer-film-grain pointer-events-none absolute inset-0 z-0"
            aria-hidden="true"
          />

          {/* Giant Background Typography */}
          <div
            className="pointer-events-none absolute bottom-0 sm:-bottom-[0.8vw] inset-x-0 px-3 sm:px-6 flex justify-center z-0 select-none"
            aria-hidden="true"
          >
            <div ref={giantTextRef} className="whitespace-nowrap will-change-transform">
              <span className="footer-giant-bg-text inline-block whitespace-nowrap font-manrope">
                HEADSPACE
              </span>
            </div>
          </div>

          {/* Parallax Curtain Stage */}
          <div
            ref={stageRef}
            className="relative z-10 flex flex-1 flex-col justify-between w-full min-h-[56vh] will-change-transform"
          >
            {/* Main Center CTA Section */}
            <div className="relative z-20 flex flex-1 flex-col items-center justify-center px-5 sm:px-8 pt-3 sm:pt-5 pb-24 sm:pb-28 md:pb-32 lg:pb-[8.5vw] w-full max-w-5xl mx-auto">
            <h2
              ref={headingRef}
              className="text-[1.9rem] sm:text-5xl md:text-6xl lg:text-7xl font-extrabold footer-text-glow tracking-[-0.035em] leading-[1.06] text-center max-w-4xl"
            >
              Ready to join the conversation?
            </h2>

            <p
              ref={subtextRef}
              className="mt-3 sm:mt-5 text-xs sm:text-sm md:text-base text-[#929B97] font-normal leading-relaxed text-center max-w-xl"
            >
              Every great idea starts with a conversation. Find your voice, share your perspective, and become part of something meaningful.
            </p>

            {/* Primary Interactive Magnetic CTA Buttons */}
            <div
              ref={ctaRef}
              className="mt-6 sm:mt-9 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 w-full sm:w-auto"
            >
              <MagneticButton
                as="a"
                href="#podcast"
                onClick={(e) => smoothScrollToTarget(e, "#podcast")}
                className="footer-glass-pill w-full sm:w-auto px-5 sm:px-9 py-3.5 sm:py-4 rounded-full text-[#F5F7F6] font-bold text-[11px] sm:text-sm tracking-[0.08em] sm:tracking-[0.12em] uppercase inline-flex items-center justify-center gap-2 sm:gap-2.5 whitespace-nowrap group"
              >
                <Headphones className="w-4 h-4 text-[#62E8C5] transition-transform duration-300 group-hover:scale-110 shrink-0" />
                <span>EXPLORE EPISODES</span>
                <ArrowUpRight className="w-4 h-4 text-[#A5F5E1]/80 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0" />
              </MagneticButton>

              <MagneticButton
                as="a"
                href="#join-orbit"
                onClick={(e) => smoothScrollToTarget(e, "#join-orbit")}
                className="footer-glass-pill w-full sm:w-auto px-5 sm:px-9 py-3.5 sm:py-4 rounded-full text-[#F5F7F6] font-bold text-[11px] sm:text-sm tracking-[0.08em] sm:tracking-[0.12em] uppercase inline-flex items-center justify-center gap-2 sm:gap-2.5 whitespace-nowrap group"
              >
                <Sparkles className="w-4 h-4 text-[#62E8C5] transition-transform duration-300 group-hover:rotate-12 shrink-0" />
                <span>BECOME A PART OF HEADSPACE</span>
                <ArrowUpRight className="w-4 h-4 text-[#A5F5E1]/80 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0" />
              </MagneticButton>
            </div>
          </div>

          {/* 3. Bottom Footer Bar */}
          <div
            ref={bottomRef}
            className="relative z-20 w-full pb-5 sm:pb-7 px-5 sm:px-8 md:px-12 flex items-center justify-end shrink-0"
          >
            {/* Circular Back-to-Top Button */}
            <MagneticButton
              as="button"
              onClick={scrollToTop}
              aria-label="Scroll back to top"
              className="w-11 h-11 sm:w-12 sm:h-12 rounded-full footer-glass-pill flex items-center justify-center text-[#929B97] hover:text-[#62E8C5] group"
            >
              <ArrowUp className="w-4 h-4 sm:w-5 sm:h-5 transform group-hover:-translate-y-1 transition-transform duration-300" />
            </MagneticButton>
          </div>
        </div>
        </div>
      </footer>
    </>
  );
}

export default CinematicFooter;
