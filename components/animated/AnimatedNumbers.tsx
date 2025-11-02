"use client"

import { useEffect, useRef } from "react"
import { motion, useInView, useMotionValue, useSpring } from "framer-motion"

interface AnimatedNumbersProps {
  value: number
  suffix?: string
  duration?: number
  className?: string
}

export function AnimatedNumbers({
  value,
  suffix = "",
  duration = 2,
  className,
}: AnimatedNumbersProps) {
  const ref = useRef<HTMLSpanElement>(null)
  const motionValue = useMotionValue(0)
  const springValue = useSpring(motionValue, {
    damping: 60,
    stiffness: 100,
  })
  const isInView = useInView(ref, { once: true, margin: "0px" })

  useEffect(() => {
    if (isInView) {
      motionValue.set(value)
    }
  }, [motionValue, isInView, value])

  useEffect(() => {
    springValue.on("change", (latest) => {
      if (ref.current) {
        ref.current.textContent = Intl.NumberFormat("ru-RU").format(
          Math.round(latest)
        ) + suffix
      }
    })
  }, [springValue, suffix])

  return <span ref={ref} className={className} />
}

