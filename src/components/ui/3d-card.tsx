"use client";

import * as React from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Props for the InteractiveTravelCard component.
 */
export interface InteractiveTravelCardProps {
  /** The main title for the card, e.g., "HEADSPACE Core Members" */
  title: string;
  /** A subtitle or description, e.g., "The Conversation Club" */
  subtitle: string;
  /** The URL for the background image. */
  imageUrl: string;
  /** The text for the primary action button, e.g., "Meet the Crew" */
  actionText?: string;
  /** The destination URL for the top-right link. */
  href?: string;
  /** Callback function when the primary action button is clicked. */
  onActionClick?: () => void;
  /** Optional badge text at top left, e.g. "THE CREW BEHIND THE MIC" */
  badge?: string;
  /** Optional bottom content / statistics slot */
  children?: React.ReactNode;
  /** Optional additional class names for custom styling. */
  className?: string;
}

/**
 * A responsive and theme-adaptive card with a 3D tilt effect on hover.
 */
export const InteractiveTravelCard = React.forwardRef<
  HTMLDivElement,
  InteractiveTravelCardProps
>(
  (
    {
      title,
      subtitle,
      imageUrl,
      actionText = "Join the Club",
      href = "#explore",
      onActionClick,
      badge,
      children,
      className,
    },
    ref
  ) => {
    // --- 3D Tilt Animation Logic ---
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    const springConfig = { damping: 18, stiffness: 140 };
    const springX = useSpring(mouseX, springConfig);
    const springY = useSpring(mouseY, springConfig);

    const rotateX = useTransform(springY, [-0.5, 0.5], ["9deg", "-9deg"]);
    const rotateY = useTransform(springX, [-0.5, 0.5], ["-9deg", "9deg"]);

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
      if (
        typeof window !== "undefined" &&
        !window.matchMedia("(hover: hover) and (pointer: fine)").matches
      ) {
        return;
      }
      const rect = e.currentTarget.getBoundingClientRect();
      const { width, height, left, top } = rect;
      const mouseXVal = e.clientX - left;
      const mouseYVal = e.clientY - top;
      const xPct = mouseXVal / width - 0.5;
      const yPct = mouseYVal / height - 0.5;
      mouseX.set(xPct);
      mouseY.set(yPct);
    };

    const handleMouseLeave = () => {
      mouseX.set(0);
      mouseY.set(0);
    };

    return (
      <div style={{ perspective: "1200px" }} className="w-full">
        <motion.div
          ref={ref}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          style={{
            rotateX,
            rotateY,
            transformStyle: "preserve-3d",
          }}
          className={cn(
            "relative w-full rounded-3xl bg-black/60 backdrop-blur-xl shadow-2xl border border-white/20 p-4 sm:p-6 transition-colors duration-300 hover:border-[#55E8C7]/50 group",
            className
          )}
        >
          {/* Main Visual Frame with 3D Depth Elevation */}
          <div
            style={{
              transform: "translateZ(30px)",
              transformStyle: "preserve-3d",
            }}
            className="relative w-full aspect-[16/9] sm:aspect-[21/10] max-h-[520px] rounded-2xl overflow-hidden border border-white/10 shadow-inner group/img"
          >
            {/* Background Image */}
            <img
              src={imageUrl}
              alt={`${title}, ${subtitle}`}
              loading="lazy"
              decoding="async"
              className="absolute inset-0 h-full w-full rounded-2xl object-cover object-center transition-transform duration-700 ease-out group-hover/img:scale-[1.03]"
            />

            {/* Darkening overlay for contrast */}
            <div className="absolute inset-0 h-full w-full rounded-2xl bg-gradient-to-t from-black/85 via-black/30 to-black/30" />

            {/* Top-Right Interactive Link Pill */}
            {href && (
              <motion.a
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                whileHover={{ scale: 1.1, rotate: "3deg" }}
                whileTap={{ scale: 0.92 }}
                aria-label={`Learn more about ${title}`}
                style={{ transform: "translateZ(55px)" }}
                className="absolute top-4 right-4 z-20 flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-full bg-black/40 backdrop-blur-md ring-1 ring-inset ring-white/30 text-white transition-all duration-300 hover:bg-[#55E8C7] hover:text-[#111111] hover:ring-[#55E8C7] shadow-lg"
              >
                <ArrowUpRight className="h-5 w-5" />
              </motion.a>
            )}

            {/* Badge & Text in Lower Third */}
            <div
              style={{ transform: "translateZ(45px)" }}
              className="absolute bottom-4 left-4 sm:bottom-6 sm:left-6 z-10 flex flex-col text-white max-w-lg"
            >
              {badge && (
                <span className="text-xs font-mono text-[#55E8C7] tracking-wider uppercase font-semibold mb-1">
                  {badge}
                </span>
              )}
              <h3 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-white tracking-tight">
                {title}
              </h3>
              <p className="text-xs sm:text-sm text-white/80 mt-1 leading-relaxed hidden sm:block font-light">
                {subtitle}
              </p>
            </div>
          </div>

          {/* Bottom Statistics or Custom Content */}
          {children && (
            <div
              style={{ transform: "translateZ(20px)" }}
              className="mt-6 pt-6 border-t border-white/15"
            >
              {children}
            </div>
          )}

          {/* Optional Action Button if provided without children */}
          {!children && actionText && (
            <motion.button
              onClick={onActionClick}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              style={{ transform: "translateZ(40px)" }}
              className={cn(
                "mt-6 w-full rounded-xl py-3.5 text-center font-bold text-sm text-[#111111] bg-[#55E8C7] transition-all duration-300 shadow-md hover:shadow-xl hover:bg-white cursor-pointer"
              )}
            >
              {actionText}
            </motion.button>
          )}
        </motion.div>
      </div>
    );
  }
);

InteractiveTravelCard.displayName = "InteractiveTravelCard";

export default InteractiveTravelCard;
