'use client'

import * as React from 'react'
import { motion, useInView, type Variants } from 'framer-motion'
import { cn } from '@/lib/utils'

export interface TimelineContentProps extends React.HTMLAttributes<HTMLElement> {
  as?: React.ElementType
  animationNum?: number
  timelineRef?: React.RefObject<HTMLElement | null>
  customVariants?: Variants
  href?: string
  target?: string
  rel?: string
  children?: React.ReactNode
  className?: string
  [key: string]: any
}

export function TimelineContent({
  as: Component = 'div',
  animationNum = 0,
  timelineRef,
  customVariants,
  children,
  className,
  ...props
}: TimelineContentProps) {
  const localRef = React.useRef<HTMLElement>(null)
  const targetRef = timelineRef || localRef
  const isInView = useInView(targetRef, { once: true, amount: 0.15 })

  const defaultVariants: Variants = {
    hidden: {
      opacity: 0,
      y: 20,
      filter: 'blur(8px)',
    },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      transition: {
        delay: i * 0.15,
        duration: 0.6,
        ease: [0.22, 1, 0.36, 1],
      },
    }),
  }

  const variants = customVariants || defaultVariants
  const MotionComponent = (motion as any)[Component] || motion.div

  return (
    <MotionComponent
      ref={timelineRef ? undefined : localRef}
      initial="hidden"
      animate={isInView ? 'visible' : 'hidden'}
      custom={animationNum}
      variants={variants}
      className={cn(className)}
      {...props}
    >
      {children}
    </MotionComponent>
  )
}

export default TimelineContent
