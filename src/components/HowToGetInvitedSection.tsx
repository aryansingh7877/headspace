import React, { useId } from 'react'

interface ImageFrame {
  x: number
  y: number
  width: number
  height: number
}

interface HowToGetInvitedSectionProps {
  id?: string
  side?: 'right' | 'left'
  imageSrc?: string
  imageFrame?: ImageFrame
}

// Pure single-segment cubic Bezier curves in 780x600 space (midline at y = 300)
// Keeps curves strictly inside y = 6..594 so top/bottom section bounds never chop the edge flat
const RIGHT_UPPER_CURVE = "M 20 300 C 280 300, 610 210, 780 6"
const RIGHT_LOWER_CURVE = "M 20 300 C 280 300, 610 390, 780 594"
const RIGHT_CLIP_PATH = `${RIGHT_UPPER_CURVE} L 790 6 L 790 594 L 780 594 C 610 390, 280 300, 20 300 Z`

const LEFT_UPPER_CURVE = "M 760 300 C 500 300, 170 210, 0 6"
const LEFT_LOWER_CURVE = "M 760 300 C 500 300, 170 390, 0 594"
const LEFT_CLIP_PATH = `${LEFT_UPPER_CURVE} L -10 6 L -10 594 L 0 594 C 170 390, 500 300, 760 300 Z`

const DEFAULT_FRAME: ImageFrame = {
  x: -210,
  y: -270,
  width: 1280,
  height: 960,
}

export default function HowToGetInvitedSection({
  id = "how-to-get-invited",
  side = "right",
  imageSrc = "/optimized/hs8.webp",
  imageFrame = DEFAULT_FRAME,
}: HowToGetInvitedSectionProps) {
  const uid = useId()
  const clipId = `${uid}-photo-clip`
  const strokeGradId = `${uid}-curve-grad`
  const isLeft = side === "left"

  const upperCurve = isLeft ? LEFT_UPPER_CURVE : RIGHT_UPPER_CURVE
  const lowerCurve = isLeft ? LEFT_LOWER_CURVE : RIGHT_LOWER_CURVE
  const clipPath = isLeft ? LEFT_CLIP_PATH : RIGHT_CLIP_PATH

  return (
    <section
      id={id}
      className="relative w-full h-[270px] sm:h-[440px] md:h-[520px] lg:h-[600px] xl:h-[640px] flex items-center bg-[#F6F2EA] text-[#080C0A] overflow-hidden"
    >
      {/* Straight theme-based gradient horizontal line extending into the curved image cusp */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute top-1/2 -translate-y-1/2 h-[2px] z-0 ${
          isLeft ? "left-0 right-[6%] sm:right-[8%]" : "left-[6%] sm:left-[8%] right-0"
        }`}
        style={{
          background: isLeft
            ? "linear-gradient(270deg, rgba(85, 232, 199, 0) 0%, #55E8C7 22%, #10B981 48%, #0D9488 64%, #0D9488 100%)"
            : "linear-gradient(90deg, rgba(85, 232, 199, 0) 0%, #55E8C7 22%, #10B981 48%, #0D9488 64%, #0D9488 100%)",
        }}
      />

      {/* Organic curved photograph: height strictly <= 94% of section so curves never get chopped flat */}
      <svg
        viewBox="0 0 780 600"
        fill="none"
        aria-hidden="true"
        className={`pointer-events-none select-none absolute top-1/2 -translate-y-1/2 w-[86vw] sm:w-[62vw] lg:w-[52vw] max-w-[740px] h-auto max-h-[94%] z-10 ${
          isLeft ? "-left-3 sm:-left-5" : "-right-3 sm:-right-5"
        }`}
      >
        <defs>
          <clipPath id={clipId}>
            <path d={clipPath} />
          </clipPath>
          <linearGradient
            id={strokeGradId}
            x1={isLeft ? "100%" : "0%"}
            y1="50%"
            x2={isLeft ? "0%" : "100%"}
            y2="50%"
          >
            <stop offset="0%" stopColor="#0D9488" />
            <stop offset="55%" stopColor="#10B981" />
            <stop offset="100%" stopColor="#55E8C7" />
          </linearGradient>
        </defs>

        <g clipPath={`url(#${clipId})`}>
          <image
            href={imageSrc}
            x={imageFrame.x}
            y={imageFrame.y}
            width={imageFrame.width}
            height={imageFrame.height}
            preserveAspectRatio="xMidYMid slice"
          />
        </g>

        <path
          d={upperCurve}
          stroke={`url(#${strokeGradId})`}
          strokeWidth="2"
          vectorEffect="non-scaling-stroke"
          fill="none"
        />
        <path
          d={lowerCurve}
          stroke={`url(#${strokeGradId})`}
          strokeWidth="2"
          vectorEffect="non-scaling-stroke"
          fill="none"
        />
      </svg>
    </section>
  )
}
