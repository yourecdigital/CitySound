"use client"

import { useEffect, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"

interface Word {
  text: string
  delay: number
  className?: string
}

interface AnimatedTextSequenceProps {
  words: Word[]
  className?: string
}

export function AnimatedTextSequence({
  words,
  className,
}: AnimatedTextSequenceProps) {
  const [visibleWords, setVisibleWords] = useState<number[]>([])

  useEffect(() => {
    words.forEach((_, index) => {
      setTimeout(() => {
        setVisibleWords((prev) => [...prev, index])
      }, words[index].delay * 1000)
    })
  }, [words])

  return (
    <div className={className}>
      {words.map((word, index) => (
        <AnimatePresence key={index}>
          {visibleWords.includes(index) && (
            <motion.span
              initial={{ opacity: 0, y: 50, filter: "blur(10px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0 }}
              transition={{
                duration: 0.8,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="inline-block mr-2"
            >
              <span className={word.className}>{word.text}</span>
            </motion.span>
          )}
        </AnimatePresence>
      ))}
    </div>
  )
}

