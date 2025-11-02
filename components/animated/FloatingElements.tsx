"use client"

import { motion } from "framer-motion"

interface FloatingElement {
  size: number
  initialX: number
  initialY: number
  duration: number
  delay: number
  color: string
}

interface FloatingElementsProps {
  count?: number
}

export function FloatingElements({ count = 5 }: FloatingElementsProps) {
  const elements: FloatingElement[] = Array.from({ length: count }).map((_, i) => ({
    size: Math.random() * 100 + 50,
    initialX: Math.random() * 100,
    initialY: Math.random() * 100,
    duration: Math.random() * 10 + 10,
    delay: Math.random() * 2,
    color: "bg-primary/20",
  }))

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {elements.map((element, index) => (
        <motion.div
          key={index}
          className={`absolute rounded-full blur-3xl ${element.color}`}
          style={{
            width: element.size,
            height: element.size,
            left: `${element.initialX}%`,
            top: `${element.initialY}%`,
          }}
          animate={{
            x: [0, 50, -50, 0],
            y: [0, -50, 50, 0],
            scale: [1, 1.2, 0.8, 1],
          }}
          transition={{
            duration: element.duration,
            delay: element.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  )
}

