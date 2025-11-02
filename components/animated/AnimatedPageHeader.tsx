"use client"

import { motion } from "framer-motion"
import { AnimatedGradientText } from "@/components/animated/AnimatedGradientText"
import { cn } from "@/lib/utils"

interface AnimatedPageHeaderProps {
  title: string
  description?: string
  className?: string
  highlight?: boolean
}

export function AnimatedPageHeader({
  title,
  description,
  className,
  highlight = false,
}: AnimatedPageHeaderProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className={cn("text-center mb-12", className)}
    >
      <motion.h1
        className="text-4xl md:text-5xl font-bold mb-4"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, delay: 0.1 }}
      >
        {highlight ? (
          <AnimatedGradientText>{title}</AnimatedGradientText>
        ) : (
          title
        )}
      </motion.h1>
      {description && (
        <motion.p
          className="text-lg text-muted-foreground max-w-2xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          {description}
        </motion.p>
      )}
    </motion.div>
  )
}

