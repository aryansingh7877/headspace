"use client"

import * as React from "react"
import {
  HTMLMotionProps,
  MotionValue,
  Variants,
  motion,
  useMotionValue,
  useScroll,
  useTransform,
} from "framer-motion"
import { cn } from "@/lib/utils"

interface ContainerScrollContextValue {
  scrollYProgress: MotionValue<number>
}

const SPRING_CONFIG = {
  type: "spring" as const,
  stiffness: 100,
  damping: 16,
  mass: 0.75,
  restDelta: 0.005,
  duration: 0.3,
}

const blurVariants: Variants = {
  hidden: {
    filter: "blur(10px)",
    opacity: 0,
    y: 16,
  },
  visible: {
    filter: "blur(0px)",
    opacity: 1,
    y: 0,
  },
}

const ContainerScrollContext = React.createContext<
  ContainerScrollContextValue | undefined
>(undefined)

export function useContainerScrollContext() {
  const context = React.useContext(ContainerScrollContext)
  if (!context) {
    throw new Error(
      "useContainerScrollContext must be used within a ContainerScroll Component"
    )
  }
  return context
}

export const ContainerScroll = ({
  children,
  className,
  style,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) => {
  const scrollRef = React.useRef<HTMLDivElement>(null)
  const motionProgress = useMotionValue(0)

  // High-performance scroll tracking that works seamlessly with both
  // standard window scrolling AND FolioFoldMenu/Lenis inside .ffm-page
  React.useEffect(() => {
    const el = scrollRef.current
    if (!el) return

    const scrollTarget = el.closest(".ffm-page") || window

    let isVisible = false
    let rafPending = false

    const updateScroll = () => {
      rafPending = false
      if (!scrollRef.current) return
      const rect = scrollRef.current.getBoundingClientRect()
      const windowHeight = window.innerHeight
      const totalScrollable = scrollRef.current.offsetHeight - windowHeight

      if (totalScrollable <= 0) {
        motionProgress.set(1)
        return
      }

      // Calculate progress 0 -> 1 as the container scrolls through the viewport
      const currentScroll = -rect.top
      const rawProgress = Math.max(
        0,
        Math.min(1, currentScroll / totalScrollable)
      )
      motionProgress.set(rawProgress)
    }

    const onScrollOrResize = () => {
      if (!isVisible || rafPending) return
      rafPending = true
      requestAnimationFrame(updateScroll)
    }

    const io = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting
        if (isVisible) updateScroll()
      },
      { rootMargin: "200px 0px" }
    )
    io.observe(el)

    scrollTarget.addEventListener("scroll", onScrollOrResize, { passive: true })
    window.addEventListener("resize", onScrollOrResize, { passive: true })
    updateScroll()

    return () => {
      io.disconnect()
      scrollTarget.removeEventListener("scroll", onScrollOrResize)
      window.removeEventListener("resize", onScrollOrResize)
    }
  }, [motionProgress])

  return (
    <ContainerScrollContext.Provider value={{ scrollYProgress: motionProgress }}>
      <div
        ref={scrollRef}
        className={cn("relative min-h-[120vh]", className)}
        style={{
          perspective: "1000px",
          perspectiveOrigin: "center top",
          transformStyle: "preserve-3d",
          ...style,
        }}
        {...props}
      >
        {children}
      </div>
    </ContainerScrollContext.Provider>
  )
}
ContainerScroll.displayName = "ContainerScroll"

export const ContainerSticky = ({
  className,
  style,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) => {
  return (
    <div
      className={cn(
        "sticky left-0 top-0 w-full overflow-hidden",
        className
      )}
      style={{
        perspective: "1100px",
        perspectiveOrigin: "center 40%",
        transformStyle: "preserve-3d",
        ...style,
      }}
      {...props}
    />
  )
}
ContainerSticky.displayName = "ContainerSticky"

export const GalleryContainer = ({
  children,
  className,
  style,
  ...props
}: React.HTMLAttributes<HTMLDivElement> & HTMLMotionProps<"div">) => {
  const { scrollYProgress } = useContainerScrollContext()
  // Starts with a deep 3D perspective tilt (65deg), then rotates smoothly upright (0deg) on scroll
  const rotateX = useTransform(scrollYProgress, [0, 0.45], [65, 0])
  const scale = useTransform(scrollYProgress, [0, 0.45], [1.14, 1])

  return (
    <motion.div
      className={cn(
        "relative grid size-full grid-cols-2 sm:grid-cols-3 gap-2.5 sm:gap-4 rounded-2xl will-change-transform",
        className
      )}
      style={{
        rotateX,
        scale,
        transformPerspective: 1100,
        transformStyle: "preserve-3d",
        transformOrigin: "50% 65%",
        perspective: "1100px",
        ...style,
      }}
      {...props}
    >
      {children}
    </motion.div>
  )
}
GalleryContainer.displayName = "GalleryContainer"

export const GalleryCol = ({
  className,
  style,
  yRange = ["0%", "-10%"],
  ...props
}: HTMLMotionProps<"div"> & { yRange?: string[] }) => {
  const { scrollYProgress } = useContainerScrollContext()
  const y = useTransform(scrollYProgress, [0.35, 0.85], yRange)

  return (
    <motion.div
      className={cn("relative flex w-full flex-col gap-2.5 sm:gap-4", className)}
      style={{
        y,
        transformStyle: "preserve-3d",
        ...style,
      }}
      {...props}
    />
  )
}
GalleryCol.displayName = "GalleryCol"

export const ContainerStagger = React.forwardRef<
  HTMLDivElement,
  HTMLMotionProps<"div">
>(({ className, viewport, transition, ...props }, ref) => {
  return (
    <motion.div
      className={cn("relative", className)}
      ref={ref}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, ...viewport }}
      transition={{
        staggerChildren: transition?.staggerChildren || 0.18,
        ...transition,
      }}
      {...props}
    />
  )
})
ContainerStagger.displayName = "ContainerStagger"

export const ContainerAnimated = React.forwardRef<
  HTMLDivElement,
  HTMLMotionProps<"div">
>(({ className, transition, ...props }, ref) => {
  return (
    <motion.div
      ref={ref}
      className={cn(className)}
      variants={blurVariants}
      transition={SPRING_CONFIG || transition}
      {...props}
    />
  )
})
ContainerAnimated.displayName = "ContainerAnimated"
