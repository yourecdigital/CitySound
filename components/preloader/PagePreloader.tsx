"use client"

import { useEffect, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import Image from "next/image"
import { usePreloader } from "@/components/preloader/ContentWrapper"

export function PagePreloader() {
  const [progress, setProgress] = useState(0)
  const [isVisible, setIsVisible] = useState(true)
  const [mounted, setMounted] = useState(false)
  const { setIsLoaded } = usePreloader()

  useEffect(() => {
    setMounted(true)
    
    // Симуляция загрузки с плавным увеличением
    let animationFrameId: number
    let startTime = Date.now()
    const duration = 2500 // Общая длительность в миллисекундах
    
    const animate = () => {
      const elapsed = Date.now() - startTime
      const progressValue = Math.min((elapsed / duration) * 100, 100)
      
      // Плавное обновление без резких скачков
      setProgress(progressValue)
      
      if (progressValue < 100) {
        animationFrameId = requestAnimationFrame(animate)
      } else {
        // Уведомляем о завершении загрузки
        setIsLoaded(true)
        // Небольшая задержка перед скрытием
        setTimeout(() => {
          setIsVisible(false)
        }, 300)
      }
    }
    
    animationFrameId = requestAnimationFrame(animate)
    
    return () => {
      if (animationFrameId) {
        cancelAnimationFrame(animationFrameId)
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // Не рендерим на сервере
  if (!mounted) {
    return null
  }

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="fixed inset-0 z-[99999] bg-background flex flex-col items-center justify-center px-4"
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            width: "100vw",
            height: "100vh",
            margin: 0,
          }}
        >
          {/* Логотип или название компании - абсолютно по центру */}
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.6, type: "spring" }}
            className="mb-4 sm:mb-6 md:mb-8 text-center w-full flex flex-col items-center"
          >
            <div className="relative w-32 h-32 sm:w-40 sm:h-40 md:w-48 md:h-48 lg:w-56 lg:h-56 mb-3 sm:mb-4">
              <Image
                src="/logo.png"
                alt="СитиСаунд"
                fill
                className="object-contain"
                priority
                sizes="(max-width: 640px) 128px, (max-width: 768px) 160px, (max-width: 1024px) 192px, 224px"
              />
            </div>
            <p className="text-xs sm:text-sm md:text-base text-muted-foreground mt-2 sm:mt-3 px-4">
              Профессиональное оборудование для мероприятий
            </p>
          </motion.div>

          {/* Прогресс-бар - адаптивный, по центру */}
          <div className="w-full max-w-[280px] xs:max-w-xs sm:max-w-md md:max-w-lg px-4 sm:px-8 mx-auto">
            <div className="h-1.5 sm:h-2 bg-muted rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-primary to-primary/80 rounded-full"
                initial={{ width: "0%" }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.3, ease: "easeOut" }}
              />
            </div>

            {/* Индикатор процентов - адаптивный, по центру, без мерцания */}
            <div className="mt-3 sm:mt-4 text-center">
              <span className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-primary inline-block tabular-nums">
                {Math.round(progress)}%
              </span>
            </div>
          </div>

          {/* Индикатор загрузки (spinner) - адаптивный, по центру */}
          <motion.div
            className="mt-4 sm:mt-6 md:mt-8 flex justify-center"
            animate={{ rotate: 360 }}
            transition={{
              duration: 1,
              repeat: Infinity,
              ease: "linear",
            }}
          >
            <div className="w-6 h-6 xs:w-7 xs:h-7 sm:w-8 sm:h-8 md:w-10 md:h-10 border-3 sm:border-4 md:border-[5px] border-primary border-t-transparent rounded-full" />
          </motion.div>

          {/* Текст под спиннером - по центру */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="mt-3 sm:mt-4 md:mt-6 text-xs sm:text-sm md:text-base text-muted-foreground text-center max-w-xs sm:max-w-sm mx-auto px-4"
          >
            Загрузка оборудования...
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

