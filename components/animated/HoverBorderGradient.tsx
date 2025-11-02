"use client"

import { ReactNode } from "react"
import { motion } from "framer-motion"
import { cn } from "@/lib/utils"

interface HoverBorderGradientProps {
  children: ReactNode
  className?: string
  containerClassName?: string
  as?: React.ElementType
}

export function HoverBorderGradient({
  children,
  className,
  containerClassName,
  as: Component = "div",
}: HoverBorderGradientProps) {
  return (
    <Component
      className={cn(
        "group relative flex items-center justify-center overflow-hidden rounded-lg border bg-background p-[2px]",
        containerClassName
      )}
    >
      <div className={cn("relative z-10 w-full bg-background", className)}>
        {children}
      </div>
      <motion.div
        className="absolute inset-0 z-0 rounded-lg opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background:
            "linear-gradient(to right, #dc3545, #dc3545, #dc3545, #dc3545)",
          backgroundSize: "200% 200%",
        }}
        animate={{
          backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: "linear",
        }}
      />
    </Component>
  )
}

