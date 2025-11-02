"use client"

import { ReactNode } from "react"
import { motion } from "framer-motion"
import { cn } from "@/lib/utils"

interface WaveTextProps {
  children: string
  className?: string
  delay?: number
}

export function WaveText({ children, className, delay = 0 }: WaveTextProps) {
  const words = children.split(" ")

  return (
    <div className={cn("inline-block", className)}>
      {words.map((word, index) => (
        <motion.span
          key={index}
          className="inline-block mr-2"
          initial={{ y: 0 }}
          animate={{
            y: [0, -10, 0],
          }}
          transition={{
            duration: 1.5,
            delay: delay + index * 0.1,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          {word}
        </motion.span>
      ))}
    </div>
  )
}

