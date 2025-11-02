"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"

interface TypewriterEffectProps {
  words: string[]
  className?: string
  cursorClassName?: string
  typingSpeed?: number
  deletingSpeed?: number
  delayBetweenWords?: number
}

export function TypewriterEffect({
  words,
  className = "",
  cursorClassName = "",
  typingSpeed = 100,
  deletingSpeed = 50,
  delayBetweenWords = 2000,
}: TypewriterEffectProps) {
  const [currentWordIndex, setCurrentWordIndex] = useState(0)
  const [currentText, setCurrentText] = useState("")
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    const currentWord = words[currentWordIndex]
    if (!currentWord) return

    let timeout: NodeJS.Timeout

    if (!isDeleting && currentText === currentWord) {
      // Слово напечатано полностью, ждем перед удалением
      timeout = setTimeout(() => setIsDeleting(true), delayBetweenWords)
    } else if (isDeleting && currentText === "") {
      // Слово удалено, переходим к следующему
      setIsDeleting(false)
      setCurrentWordIndex((prev) => (prev + 1) % words.length)
    } else if (isDeleting) {
      // Удаляем символы
      timeout = setTimeout(() => {
        setCurrentText((prev) => prev.slice(0, -1))
      }, deletingSpeed)
    } else {
      // Печатаем символы
      timeout = setTimeout(() => {
        setCurrentText((prev) => currentWord.slice(0, prev.length + 1))
      }, typingSpeed)
    }

    return () => {
      if (timeout) clearTimeout(timeout)
    }
  }, [currentText, isDeleting, currentWordIndex, words, typingSpeed, deletingSpeed, delayBetweenWords])

  return (
    <span className={className}>
      {currentText}
      <motion.span
        className={cursorClassName}
        animate={{ opacity: [1, 1, 0, 0] }}
        transition={{
          duration: 1,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        |
      </motion.span>
    </span>
  )
}

