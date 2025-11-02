"use client"

import { motion } from "framer-motion"
import { ReactNode } from "react"
import { useIntersectionObserver } from "@/hooks/use-intersection-observer"

interface SectionFadeInProps {
  children: ReactNode
  delay?: number
  className?: string
}

export function SectionFadeIn({
  children,
  delay = 0,
  className,
}: SectionFadeInProps) {
  const { targetRef, hasIntersected } = useIntersectionObserver()

  return (
    <motion.div
      ref={targetRef as React.RefObject<HTMLDivElement>}
      initial={{ opacity: 0, y: 30 }}
      animate={hasIntersected ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
      transition={{ duration: 0.6, delay }}
      className={className}
    >
      {children}
    </motion.div>
  )
}


