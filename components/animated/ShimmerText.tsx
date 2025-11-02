"use client"

import { ReactNode } from "react"
import { motion } from "framer-motion"
import { cn } from "@/lib/utils"

interface ShimmerTextProps {
  children: ReactNode
  className?: string
  shimmerWidth?: string
}

export function ShimmerText({
  children,
  className,
  shimmerWidth = "100px",
}: ShimmerTextProps) {
  return (
    <span
      className={cn(
        "relative inline-block text-white font-bold",
        className
      )}
    >
      <span className="relative z-20 drop-shadow-lg">{children}</span>
      <motion.span
        className="absolute inset-0 z-10 overflow-hidden pointer-events-none"
      >
        <motion.div
          className="h-full bg-gradient-to-r from-transparent via-white to-transparent"
          style={{
            width: shimmerWidth,
            opacity: 0.9,
          }}
          animate={{
            x: ["-200%", "200%"],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut",
            repeatDelay: 0.5,
          }}
        />
      </motion.span>
    </span>
  )
}

