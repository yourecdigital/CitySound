"use client"

import { forwardRef, useRef } from "react"
import { motion } from "framer-motion"
import { cn } from "@/lib/utils"

export interface AnimatedBeamProps {
  className?: string
  containerRef: React.RefObject<HTMLDivElement>
  fromRef: React.RefObject<HTMLDivElement>
  toRef: React.RefObject<HTMLDivElement>
  curvature?: number
  duration?: number
  delay?: number
}

const AnimatedBeam = forwardRef<SVGPathElement, AnimatedBeamProps>(
  (
    {
      className,
      containerRef,
      fromRef,
      toRef,
      curvature = 0,
      duration = 3,
      delay = 0,
    },
    ref
  ) => {
    const id = `beam-${Math.random().toString(36).substring(7)}`

  const svgRef = useRef<SVGSVGElement>(null)

  return (
    <svg
      ref={svgRef}
      className="pointer-events-none absolute left-0 top-0 h-full w-full overflow-visible"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
        <defs>
          <linearGradient id={id} gradientUnits="userSpaceOnUse">
            <stop stopColor="#dc3545" stopOpacity="0" />
            <stop stopColor="#dc3545" stopOpacity="0.5" />
            <stop offset="0.5" stopColor="#dc3545" stopOpacity="1" />
            <stop offset="1" stopColor="#dc3545" stopOpacity="0.5" />
            <stop stopColor="#dc3545" stopOpacity="0" />
          </linearGradient>
          <motion.linearGradient
            id={`${id}-animated`}
            gradientUnits="userSpaceOnUse"
            animate={{
              x1: [0, containerRef.current?.offsetWidth || 0, 0],
              x2: [0, containerRef.current?.offsetWidth || 0, 0],
            }}
            transition={{
              duration,
              delay,
              repeat: Infinity,
              ease: "linear",
            }}
          >
            <stop stopColor="#dc3545" stopOpacity="0" />
            <stop stopColor="#dc3545" stopOpacity="0.5" />
            <stop offset="0.5" stopColor="#dc3545" stopOpacity="1" />
            <stop offset="1" stopColor="#dc3545" stopOpacity="0.5" />
            <stop stopColor="#dc3545" stopOpacity="0" />
          </motion.linearGradient>
        </defs>
        <motion.path
          ref={ref}
          d={`M ${fromRef.current?.offsetLeft || 0},${fromRef.current?.offsetTop || 0} Q ${
            (fromRef.current?.offsetLeft || 0) + (toRef.current?.offsetLeft || 0)
          } / 2 + ${curvature},${((fromRef.current?.offsetTop || 0) + (toRef.current?.offsetTop || 0)) / 2} ${
            toRef.current?.offsetLeft || 0
          },${toRef.current?.offsetTop || 0}`}
          stroke={`url(#${id})`}
          strokeWidth="2"
          className={cn("pointer-events-none", className)}
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 1, delay }}
        />
      </svg>
    )
  }
)

AnimatedBeam.displayName = "AnimatedBeam"

export { AnimatedBeam }

