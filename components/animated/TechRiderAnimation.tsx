"use client"

import { ReactNode } from "react"
import { motion } from "framer-motion"
import { cn } from "@/lib/utils"

interface TechRiderAnimationProps {
  children: ReactNode
  className?: string
  delay?: number
}

export function TechRiderAnimation({
  children,
  className,
  delay = 0,
}: TechRiderAnimationProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.5, filter: "blur(20px)" }}
      animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
      transition={{
        duration: 1.2,
        delay,
        ease: [0.16, 1, 0.3, 1],
      }}
      className={cn("relative", className)}
    >
      {/* Эффект подключения - линии соединяются */}
      <motion.svg
        className="absolute inset-0 w-full h-full opacity-20"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 0.2 }}
        transition={{ duration: 1.5, delay: delay + 0.3 }}
      >
        <motion.path
          d="M 0 50 Q 50 0, 100 50 T 200 50"
          stroke="currentColor"
          strokeWidth="2"
          fill="none"
          className="text-primary"
          strokeDasharray="5,5"
        />
      </motion.svg>

      {/* Контент */}
      <div className="relative z-10">{children}</div>

      {/* Эффект энергии вокруг текста */}
      <motion.div
        className="absolute inset-0 -z-10 rounded-lg"
        animate={{
          boxShadow: [
            "0 0 20px rgba(220, 53, 69, 0.3)",
            "0 0 40px rgba(220, 53, 69, 0.5)",
            "0 0 20px rgba(220, 53, 69, 0.3)",
          ],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
    </motion.div>
  )
}

