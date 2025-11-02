"use client"

import { ReactNode } from "react"
import { motion } from "framer-motion"
import { cn } from "@/lib/utils"

interface PowerUpEffectProps {
  children: ReactNode
  className?: string
  delay?: number
}

export function PowerUpEffect({
  children,
  className,
  delay = 0,
}: PowerUpEffectProps) {
  return (
    <motion.div
      className={cn("relative inline-block", className)}
      initial={{ opacity: 0, scale: 0, rotate: -180 }}
      animate={{ opacity: 1, scale: 1, rotate: 0 }}
      transition={{
        duration: 1,
        delay,
        type: "spring",
        stiffness: 200,
        damping: 15,
      }}
    >
      {/* Эффект энергии */}
      <motion.div
        className="absolute inset-0 rounded-lg"
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.5, 0.8, 0.5],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        style={{
          background: "radial-gradient(circle, rgba(220, 53, 69, 0.3) 0%, transparent 70%)",
        }}
      />

      {/* Контент */}
      <span className="relative z-10">{children}</span>

      {/* Линии подключения */}
      <motion.svg
        className="absolute inset-0 w-full h-full opacity-30"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.3 }}
        transition={{ delay: delay + 0.5 }}
      >
        <motion.line
          x1="0"
          y1="50%"
          x2="100%"
          y2="50%"
          stroke="currentColor"
          strokeWidth="1"
          className="text-primary"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1, delay: delay + 0.5 }}
        />
      </motion.svg>
    </motion.div>
  )
}

