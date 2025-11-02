"use client"

import { ReactNode } from "react"
import { motion } from "framer-motion"
import { cn } from "@/lib/utils"

interface TextRevealProps {
  children: ReactNode
  className?: string
  delay?: number
  direction?: "up" | "down" | "left" | "right"
}

export function TextReveal({
  children,
  className,
  delay = 0,
  direction = "up",
}: TextRevealProps) {
  const directions = {
    up: { y: 50 },
    down: { y: -50 },
    left: { x: 50 },
    right: { x: -50 },
  }

  const initial = directions[direction]

  return (
    <motion.span
      initial={{ opacity: 0, ...initial, filter: "blur(10px)", scale: 0.8 }}
      animate={{ opacity: 1, x: 0, y: 0, filter: "blur(0px)", scale: 1 }}
      transition={{
        duration: 0.8,
        delay,
        ease: [0.16, 1, 0.3, 1],
      }}
      className={cn("inline-block", className)}
    >
      {children}
    </motion.span>
  )
}

