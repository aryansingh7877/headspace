"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import { motion, useMotionValue, useSpring, useTransform, AnimatePresence } from "framer-motion";
import { Play, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

export interface PanoramaWallItem {
  id: string;
  number: string;
  title: string;
  subtitle?: string;
  thumbnailUrl: string;
  videoUrl: string;
  tag?: string;
}

export interface WebsitePanoramaCarouselProps {
  items: PanoramaWallItem[];
  activeIndex?: number;
  onIndexChange?: (index: number) => void;
  onSelectEpisode?: (item: PanoramaWallItem) => void;
  className?: string;
}

/**
 * WebsitePanoramaCarousel
 * 3D perspective-based room lined with 4 walls arranged around a central viewpoint.
 * Features pointer-responsive parallax, drag/swipe with momentum, and active wall focus.
 */
export function WebsitePanoramaCarousel({
  items,
  activeIndex: controlledIndex,
  onIndexChange,
  onSelectEpisode,
  className,
}: WebsitePanoramaCarouselProps) {
  const [internalIndex, setInternalIndex] = useState(0);
  const activeIndex = controlledIndex !== undefined ? controlledIndex : internalIndex;

  const containerRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);
  const startX = useRef(0);
  const currentDragDelta = useRef(0);

  // Mouse tilt parallax for pointer-responsive 3D depth
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 25, stiffness: 120 };
  const smoothMouseX = useSpring(mouseX, springConfig);
  const smoothMouseY = useSpring(mouseY, springConfig);

  const cameraRotateY = useTransform(smoothMouseX, [-0.5, 0.5], ["5deg", "-5deg"]);
  const cameraRotateX = useTransform(smoothMouseY, [-0.5, 0.5], ["-3.5deg", "3.5deg"]);

  const count = items.length;
  // Rotation angle per wall (360 / count = 90 deg for 4 walls)
  const anglePerWall = 360 / Math.max(1, count);

  // Dynamic radius calculated so the active wall fills the viewport naturally
  const [wallRadius, setWallRadius] = useState(480);

  useEffect(() => {
    const updateRadius = () => {
      const w = window.innerWidth;
      if (w < 640) {
        setWallRadius(300); // Mobile
      } else if (w < 1024) {
        setWallRadius(420); // Tablet
      } else {
        setWallRadius(540); // Desktop
      }
    };

    updateRadius();
    window.addEventListener("resize", updateRadius);
    return () => window.removeEventListener("resize", updateRadius);
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const xPct = (e.clientX - rect.left) / rect.width - 0.5;
    const yPct = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(xPct);
    mouseY.set(yPct);
  };

  const handlePointerLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const goToIndex = useCallback(
    (index: number) => {
      const normalized = (index + count) % count;
      if (controlledIndex === undefined) {
        setInternalIndex(normalized);
      }
      onIndexChange?.(normalized);
    },
    [controlledIndex, count, onIndexChange]
  );

  // Drag / Swipe handling
  const handleDragStart = (e: React.PointerEvent) => {
    isDragging.current = true;
    startX.current = e.clientX;
    currentDragDelta.current = 0;
  };

  const handleDragMove = (e: React.PointerEvent) => {
    if (!isDragging.current) return;
    currentDragDelta.current = e.clientX - startX.current;
  };

  const handleDragEnd = () => {
    if (!isDragging.current) return;
    isDragging.current = false;
    const threshold = 40;
    if (currentDragDelta.current < -threshold) {
      goToIndex(activeIndex + 1);
    } else if (currentDragDelta.current > threshold) {
      goToIndex(activeIndex - 1);
    }
  };

  return (
    <div
      ref={containerRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onPointerDown={handleDragStart}
      onPointerMoveCapture={handleDragMove}
      onPointerUp={handleDragEnd}
      onPointerCancel={handleDragEnd}
      style={{
        perspective: "1400px",
      }}
      className={cn(
        "relative w-full h-[480px] sm:h-[560px] md:h-[640px] flex items-center justify-center select-none overflow-hidden touch-pan-y",
        className
      )}
    >
      {/* Subtle Atmospheric Mint Ambient Glow behind the active wall */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[340px] sm:w-[520px] md:w-[700px] h-[340px] sm:h-[520px] md:h-[700px] bg-[#65E8CE]/8 rounded-full blur-[110px] pointer-events-none" />

      {/* 3D Panoramic Rotational Stage */}
      <motion.div
        style={{
          transformStyle: "preserve-3d",
          rotateX: cameraRotateX,
          rotateY: cameraRotateY,
        }}
        className="relative w-full h-full flex items-center justify-center pointer-events-none"
      >
        <motion.div
          animate={{
            rotateY: -activeIndex * anglePerWall,
          }}
          transition={{
            type: "spring",
            stiffness: 75,
            damping: 18,
            mass: 0.85,
          }}
          style={{
            transformStyle: "preserve-3d",
          }}
          className="relative w-full h-full flex items-center justify-center pointer-events-none"
        >
          {items.map((item, index) => {
            const angle = index * anglePerWall;
            const isActive = index === activeIndex;

            // Distance calculation for depth fading
            const diff = Math.abs(index - activeIndex);
            const wrappedDiff = Math.min(diff, count - diff);
            const isOpposite = wrappedDiff === 2;

            return (
              <div
                key={item.id}
                style={{
                  transform: `rotateY(${angle}deg) translateZ(${wallRadius}px)`,
                  transformStyle: "preserve-3d",
                }}
                className={cn(
                  "absolute pointer-events-auto transition-opacity duration-500",
                  "w-[84vw] sm:w-[68vw] md:w-[58vw] max-w-[760px] aspect-[16/9] rounded-2xl md:rounded-3xl",
                  isActive
                    ? "opacity-100 z-30 cursor-pointer shadow-[0_24px_64px_rgba(0,0,0,0.85)]"
                    : isOpposite
                    ? "opacity-15 pointer-events-none blur-[2px]"
                    : "opacity-45 hover:opacity-75 cursor-pointer z-10 blur-[0.5px]"
                )}
                onClick={() => {
                  if (isActive) {
                    onSelectEpisode?.(item);
                  } else {
                    goToIndex(index);
                  }
                }}
              >
                {/* Wall Card Frame */}
                <div
                  className={cn(
                    "relative w-full h-full rounded-2xl md:rounded-3xl overflow-hidden border transition-all duration-500",
                    isActive
                      ? "border-[#65E8CE]/60 shadow-[0_0_30px_rgba(101,232,206,0.18)]"
                      : "border-white/10 hover:border-white/25"
                  )}
                >
                  {/* Real 16:9 YouTube Thumbnail Artwork */}
                  <img
                    src={item.thumbnailUrl}
                    alt={item.title}
                    className="w-full h-full object-cover object-center select-none"
                    loading="lazy"
                  />

                  {/* Cinematic Darkening Overlays */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#080D0B]/95 via-[#080D0B]/35 to-transparent pointer-events-none" />
                  <div className="absolute inset-0 bg-gradient-to-r from-[#080D0B]/70 via-transparent to-[#080D0B]/40 pointer-events-none" />

                  {/* Top-Right Direct YouTube Badge */}
                  <div className="absolute top-3.5 right-3.5 sm:top-5 sm:right-5 z-20 flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/60 backdrop-blur-md border border-white/15 text-white/80 text-[11px] font-mono tracking-wider font-semibold">
                    <span>YOUTUBE</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#65E8CE]" />
                  </div>

                  {/* Center Elegant Play Button */}
                  <div className="absolute inset-0 flex items-center justify-center z-20 pointer-events-none">
                    <motion.div
                      whileHover={{ scale: 1.12 }}
                      whileTap={{ scale: 0.94 }}
                      className={cn(
                        "w-14 h-14 sm:w-18 sm:h-18 md:w-20 md:h-20 rounded-full flex items-center justify-center transition-all duration-300",
                        isActive
                          ? "bg-[#65E8CE] text-[#080D0B] shadow-[0_0_35px_rgba(101,232,206,0.65)] pointer-events-auto cursor-pointer"
                          : "bg-white/15 backdrop-blur-md border border-white/20 text-white/80"
                      )}
                    >
                      <Play className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 fill-current translate-x-0.5" />
                    </motion.div>
                  </div>

                  {/* Bottom Editorial Content */}
                  <div className="absolute bottom-3.5 left-3.5 right-3.5 sm:bottom-6 sm:left-6 sm:right-6 z-20 flex flex-col pointer-events-none">
                    <div className="flex items-center gap-2 mb-1.5">
                      <span className="w-2 h-2 rounded-full bg-[#65E8CE] shadow-[0_0_8px_#65E8CE]" />
                      <span className="text-[11px] sm:text-xs font-mono font-bold tracking-[0.2em] uppercase text-[#65E8CE]">
                        {item.number}
                      </span>
                      {item.tag && (
                        <>
                          <span className="text-white/30 text-xs">•</span>
                          <span className="text-[11px] font-mono text-white/70 uppercase tracking-wider">
                            {item.tag}
                          </span>
                        </>
                      )}
                    </div>
                    <h3 className="text-base sm:text-xl md:text-2xl font-extrabold text-[#F5F8F6] tracking-tight leading-snug line-clamp-2">
                      {item.title}
                    </h3>
                  </div>
                </div>
              </div>
            );
          })}
        </motion.div>
      </motion.div>
    </div>
  );
}

export default WebsitePanoramaCarousel;
