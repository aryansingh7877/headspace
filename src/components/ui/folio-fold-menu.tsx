"use client"

import * as React from "react"
import gsap from "gsap"
import Lenis from "lenis"

// Full-screen menu that folds the page away. Opening drops the page a third of
// the way down and tips it back into a rounded sheet; the links rise into the
// space it leaves, one after another. Closing pulls the links out first, then
// lifts the page back up, quicker than it came down.

export type FoldLink = {
  label: string
  href?: string
}

export type FolioFoldMenuProps = {
  links: FoldLink[]
  /** Wordmark in the top bar (string or node). */
  brand?: React.ReactNode
  /** Additional items on the right side of the bar (e.g. logos). */
  actions?: React.ReactNode
  /** The page itself. It folds away when the menu opens. */
  children?: React.ReactNode
  /** The open button's fill. */
  accent?: string
  /** Stage height. Keep it a definite length; percentages collapse once installed. */
  height?: string
  defaultOpen?: boolean
  className?: string
  onNavigate?: (link: FoldLink, index: number) => void
  onOpenChange?: (open: boolean) => void
}

// #region pose
/** Where the page sits when folded. Reduced motion drops the tilt and the scale. */
export function foldPose(reduced: boolean) {
  return reduced
    ? { yPercent: 34, scale: 1, rotationX: 0, borderRadius: 20 }
    : { yPercent: 34, scale: 0.94, rotationX: 10, borderRadius: 20 }
}

/** Link stagger in seconds: quicker per link as the list grows, capped overall. */
export function linkStagger(n: number): number {
  if (n <= 1) return 0
  return Math.min(0.05, 0.25 / (n - 1))
}

/** Open and close timings in seconds, measured off the reference fold. */
export function foldTiming(reduced: boolean) {
  return reduced
    ? { open: 0.25, close: 0.2, linksAt: 0.05, linkIn: 0.2, linkOut: 0.1, closeAt: 0 }
    : { open: 0.6, close: 0.3, linksAt: 0.18, linkIn: 0.32, linkOut: 0.14, closeAt: 0.08 }
}
// #endregion

const CSS =
  ".ffm-root{position:relative;width:100%;overflow:hidden;isolation:isolate;background:#0d0c0a;color:#f3eee5;container-type:inline-size;font-family:'Manrope',-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif}" +
  ".ffm-bar{position:absolute;z-index:5;top:0;left:0;right:0;display:flex;align-items:center;justify-content:space-between;padding:20px clamp(18px,3cqw,40px);pointer-events:none}" +
  ".ffm-bar>*{pointer-events:auto}" +
  ".ffm-brand{font-size:15px;letter-spacing:.01em;font-weight:600;color:#111111;transition:color .3s}" +
  ".ffm-root[data-open] .ffm-brand{color:#f6f1e8}" +
  ".ffm-btn{display:inline-flex;align-items:center;gap:10px;height:40px;padding:0 4px 0 14px;border:0;border-radius:999px;background:transparent;color:#111111;font:600 13px/1 'Manrope',-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;letter-spacing:.01em;cursor:pointer;transition:transform .2s cubic-bezier(.2,.8,.2,1),color .3s}" +
  ".ffm-btn:active{transform:scale(.96)}" +
  ".ffm-btn:focus-visible{outline:2px solid var(--ffm-accent);outline-offset:3px}" +
  ".ffm-root[data-open] .ffm-btn{color:#f6f1e8}" +
  ".ffm-btnlabel{position:relative;display:block;height:14px;overflow:hidden}" +
  ".ffm-btnlabel>span{display:block;height:14px;line-height:14px;transition:transform .4s cubic-bezier(.2,.8,.2,1)}" +
  ".ffm-root[data-open] .ffm-btnlabel>span{transform:translateY(-100%)}" +
  ".ffm-burger{position:relative;width:34px;height:34px;border-radius:999px;background:#111111;transition:background .3s}" +
  ".ffm-root[data-open] .ffm-burger{background:var(--ffm-accent)}" +
  ".ffm-burger>i{position:absolute;left:10px;right:10px;height:1.8px;border-radius:2px;background:#ffffff;transition:transform .4s cubic-bezier(.2,.8,.2,1),top .4s cubic-bezier(.2,.8,.2,1),background .3s}" +
  ".ffm-burger>i:first-child{top:13px}.ffm-burger>i:last-child{top:19px}" +
  ".ffm-root[data-open] .ffm-burger>i{background:#111111}" +
  ".ffm-root[data-open] .ffm-burger>i:first-child{top:16px;transform:rotate(45deg)}" +
  ".ffm-root[data-open] .ffm-burger>i:last-child{top:16px;transform:rotate(-45deg)}" +
  ".ffm-menu{position:absolute;z-index:1;left:0;right:0;top:0;height:34%;display:flex;align-items:center;justify-content:center;padding:56px clamp(18px,3cqw,40px) 0}" +
  ".ffm-links{list-style:none;margin:0;padding:0;display:flex;flex-wrap:wrap;justify-content:center;column-gap:clamp(20px,3cqw,44px);row-gap:4px}" +
  ".ffm-li{will-change:transform,opacity}" +
  ".ffm-link{display:block;padding:4px 2px;color:#f3eee5;text-decoration:none;outline:none;font-family:'Manrope',-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;font-weight:700;font-size:clamp(26px,2.8cqw,42px);line-height:1.15;letter-spacing:-.025em;transition:opacity .2s ease}" +
  ".ffm-links:hover .ffm-link{opacity:.42}" +
  ".ffm-links:hover .ffm-link:hover,.ffm-link:focus-visible{opacity:1}" +
  ".ffm-link:focus-visible{outline:1px solid rgba(243,238,229,.45);outline-offset:4px;border-radius:6px}" +
  ".ffm-page{position:absolute;z-index:2;inset:0;overflow-y:auto;overflow-x:hidden;transform-origin:50% 0;background:#1a1814;will-change:transform;scrollbar-width:none;-ms-overflow-style:none}" +
  ".ffm-page::-webkit-scrollbar{display:none;width:0;height:0}" +
  ".ffm-root[data-open] .ffm-page{cursor:pointer}" +
  ".ffm-edge{position:absolute;inset:0;z-index:3;pointer-events:none;border-radius:inherit;opacity:0;box-shadow:inset 0 1px 0 rgba(255,255,255,.28)}" +
  "@container (max-width:640px){.ffm-links{flex-direction:column;align-items:center}.ffm-menu{height:46%}.ffm-link{font-size:30px}}" +
  "@media (prefers-reduced-motion:reduce){.ffm-btnlabel>span,.ffm-burger,.ffm-burger>i,.ffm-link{transition-duration:.01ms}}"

export default function FolioFoldMenu({
  links,
  brand = "Studio",
  actions,
  children,
  accent = "#e8b77a",
  height = "100svh",
  defaultOpen = false,
  className,
  onNavigate,
  onOpenChange,
}: FolioFoldMenuProps) {
  const [open, setOpen] = React.useState(defaultOpen)
  const root = React.useRef(null as HTMLDivElement | null)
  const menu = React.useRef(null as HTMLElement | null)
  const btn = React.useRef(null as HTMLButtonElement | null)
  const ctx = React.useRef(null as gsap.Context | null)
  const pageRef = React.useRef(null as HTMLDivElement | null)
  const lenisRef = React.useRef<any>(null)
  const first = React.useRef(true)
  // Move focus into the menu only when it was opened from the keyboard.
  const byKey = React.useRef(false)
  const id = React.useId()

  // Initialize Lenis 60fps smooth scrolling with natural momentum on the page container
  React.useEffect(() => {
    const el = pageRef.current
    if (!el) return

    const lenis = new Lenis({
      wrapper: el,
      content: (el.firstElementChild as HTMLElement) || el,
      duration: 1.25,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 1.05,
      touchMultiplier: 1.6,
    })
    lenisRef.current = lenis

    let rafId: number
    function update(time: number) {
      lenis.raf(time)
      rafId = requestAnimationFrame(update)
    }
    rafId = requestAnimationFrame(update)

    return () => {
      cancelAnimationFrame(rafId)
      lenis.destroy()
    }
  }, [])

  React.useEffect(() => {
    if (lenisRef.current) {
      if (open) {
        lenisRef.current.stop()
      } else {
        lenisRef.current.start()
      }
    }
  }, [open])

  const set = React.useCallback(
    (next: boolean) => {
      setOpen(next)
      onOpenChange?.(next)
    },
    [onOpenChange]
  )

  // Rest pose on mount; open/close tweens are added to this context so they revert with it.
  React.useEffect(() => {
    const el = root.current
    if (!el) return
    const c = gsap.context(() => {
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
      if (defaultOpen) {
        gsap.set(".ffm-page", { ...foldPose(reduced), transformPerspective: 1400 })
        gsap.set(".ffm-edge", { opacity: 1 })
      } else {
        gsap.set(".ffm-li", { opacity: 0, y: reduced ? 0 : 14 })
      }
    }, el)
    ctx.current = c
    return () => {
      c.revert()
      ctx.current = null
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [links.length])

  React.useEffect(() => {
    menu.current?.toggleAttribute("inert", !open)
    if (first.current) {
      first.current = false
      return
    }
    const c = ctx.current
    if (!c) return
    c.add(() => {
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
      const T = foldTiming(reduced)
      const stagger = linkStagger(links.length)
      gsap.killTweensOf(".ffm-page, .ffm-edge, .ffm-li")
      if (open) {
        // Ease-out from the first frame: the page is already moving when the click lands.
        gsap.to(".ffm-page", { ...foldPose(reduced), transformPerspective: 1400, duration: T.open, ease: "power3.out" })
        gsap.to(".ffm-edge", { opacity: 1, duration: T.open, ease: "power1.out" })
        gsap.to(".ffm-li", { opacity: 1, y: 0, duration: T.linkIn, ease: "power2.out", stagger, delay: T.linksAt })
      } else {
        gsap.to(".ffm-li", { opacity: 0, y: reduced ? 0 : -8, duration: T.linkOut, ease: "power1.in", stagger: { each: stagger * 0.6, from: "end" } })
        gsap.to(".ffm-page", { yPercent: 0, scale: 1, rotationX: 0, borderRadius: 0, duration: T.close, ease: "power2.in", delay: T.closeAt })
        gsap.to(".ffm-edge", { opacity: 0, duration: T.close, delay: T.closeAt })
        gsap.set(".ffm-li", { y: reduced ? 0 : 14, delay: T.closeAt + T.close })
      }
    })
    if (open && byKey.current) {
      const a = menu.current?.querySelector("a")
      window.setTimeout(() => (a as HTMLElement | null)?.focus({ preventScroll: true }), 300)
    }
  }, [open, links.length])

  React.useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        set(false)
        btn.current?.focus()
      }
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [open, set])

  return (
    <div
      ref={root}
      className={"ffm-root" + (className ? " " + className : "")}
      style={{ height, ["--ffm-accent" as string]: accent }}
      data-open={open ? "" : undefined}
    >
      <style>{CSS}</style>

      <nav ref={menu} id={id} className="ffm-menu" aria-label="Main" aria-hidden={!open}>
        <ul className="ffm-links">
          {links.map((link, i) => (
            <li key={link.label + i} className="ffm-li">
              <a
                className="ffm-link"
                href={link.href ?? "#"}
                onClick={(e) => {
                  if (link.href?.startsWith("#")) {
                    e.preventDefault()
                    set(false)
                    const target = document.querySelector(link.href)
                    if (target) {
                      setTimeout(() => {
                        lenisRef.current?.scrollTo(target, { offset: 0, duration: 1.2 })
                      }, 250)
                    }
                  }
                  onNavigate?.(link, i)
                }}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div ref={pageRef} className="ffm-page" onClick={open ? () => set(false) : undefined} aria-hidden={open || undefined}>
        {children}
        <div className="ffm-edge" />
      </div>

      <header className="ffm-bar">
        <div className="ffm-brand">{brand}</div>
        <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
          {actions}
          <button
            ref={btn}
            type="button"
            className="ffm-btn"
            aria-expanded={open}
            aria-controls={id}
            onClick={(e) => {
              byKey.current = e.detail === 0
              set(!open)
            }}
          >
            <span className="ffm-btnlabel">
              <span>Menu</span>
              <span aria-hidden="true">Close</span>
            </span>
            <span className="ffm-burger" aria-hidden="true">
              <i />
              <i />
            </span>
          </button>
        </div>
      </header>
    </div>
  )
}
