"use client"

import { ReactNode } from "react"
import { motion } from "framer-motion"
import { cn } from "@/lib/utils"

interface AnimatedShinyTextProps {
  children: ReactNode
  className?: string
}

export function AnimatedShinyText({
  children,
  className,
}: AnimatedShinyTextProps) {
  return (
    <span
      className={cn(
        "relative inline-block text-white",
        className
      )}
    >
      <span className="relative z-20 drop-shadow-lg font-bold">{children}</span>
      <motion.span
        className="absolute inset-0 z-10 bg-gradient-to-r from-transparent via-white/80 to-transparent pointer-events-none"
        animate={{
          x: ["-100%", "100%"],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "linear",
        }}
        style={{
          width: "50%",
        }}
      />
    </span>
  )
}

