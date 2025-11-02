"use client"

import { useRef, useState, useEffect } from "react"
import { motion, useScroll, useTransform } from "framer-motion"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { ContactForm } from "@/components/ContactForm"
import { AnimatedGradientText } from "@/components/animated/AnimatedGradientText"
import { ShimmerText } from "@/components/animated/ShimmerText"
import { TextReveal } from "@/components/animated/TextReveal"
import { TypewriterEffect } from "@/components/animated/TypewriterEffect"
import { TechRiderAnimation } from "@/components/animated/TechRiderAnimation"
import { ParticleEffect } from "@/components/animated/ParticleEffect"
import { WaveText } from "@/components/animated/WaveText"
import { PowerUpEffect } from "@/components/animated/PowerUpEffect"
import { ArrowRight, Sparkles, Zap, AudioLines, Radio } from "lucide-react"
import Link from "next/link"

export function AnimatedHero() {
  const ref = useRef<HTMLDivElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  const [isVideoLoaded, setIsVideoLoaded] = useState(false)
  const [mounted, setMounted] = useState(false)
  
  // Хуки должны вызываться безусловно
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  })

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"])
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0])

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    // Проверяем, что мы на клиенте
    if (typeof window === "undefined" || !mounted) return

    const video = videoRef.current
    if (video) {
      const handleCanPlay = () => {
        setIsVideoLoaded(true)
        video.play().catch(() => {
          // Автовоспроизведение может быть заблокировано браузером
        })
      }

      video.addEventListener("canplaythrough", handleCanPlay)
      video.load()

      return () => {
        video.removeEventListener("canplaythrough", handleCanPlay)
      }
    }
  }, [mounted])

  return (
    <section
      ref={ref}
      className="relative flex min-h-[90vh] items-center justify-center overflow-hidden"
    >
      {/* Video Background */}
      <div className="absolute inset-0 -z-10">
        <video
          ref={videoRef}
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
          style={{
            opacity: isVideoLoaded ? 1 : 0,
            transition: "opacity 1s ease-in-out",
          }}
        >
          <source src="/hero-video.mp4" type="video/mp4" />
        </video>
        
        {/* Overlay для лучшей читаемости текста */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/60" />
        
        {/* Частицы для эффекта техники */}
        <ParticleEffect count={15} />
      </div>

      {/* Animated background elements (subtle) */}
      <div className="absolute inset-0 -z-10 opacity-30">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            x: [0, 50, 0],
            y: [0, -50, 0],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute left-1/4 top-1/4 h-72 w-72 rounded-full bg-primary/20 blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1, 1.3, 1],
            x: [0, -50, 0],
            y: [0, 50, 0],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute right-1/4 bottom-1/4 h-96 w-96 rounded-full bg-primary/20 blur-3xl"
        />
      </div>

      <motion.div
        style={mounted ? { y, opacity } : {}}
        className="container relative z-10"
      >
        <div className="mx-auto max-w-4xl text-center">
          {/* Animated badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ 
              duration: 0.8, 
              delay: 0.1,
              type: "spring",
              stiffness: 200,
              damping: 20
            }}
            whileHover={{ scale: 1.05 }}
            className="mb-8 inline-flex items-center gap-2 rounded-full border bg-background/80 backdrop-blur-md px-4 py-2 shadow-lg"
          >
            <motion.div
              animate={{ rotate: [0, 360] }}
              transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            >
              <Sparkles className="h-4 w-4 text-primary" />
            </motion.div>
            <span className="text-sm font-medium">
              Профессиональное оборудование мировых брендов
            </span>
          </motion.div>

          {/* Main heading with technical rider animation */}
          <div className="mb-6 relative">
            {/* Индикаторы подключения - как в техническом райдере */}
            <div className="absolute -left-12 top-0 hidden lg:flex flex-col gap-4">
              <motion.div
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5, type: "spring" }}
                className="w-3 h-3 rounded-full bg-primary shadow-lg shadow-primary/50"
              />
              <motion.div
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.7, type: "spring" }}
                className="w-3 h-3 rounded-full bg-primary shadow-lg shadow-primary/50"
              />
              <motion.div
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.9, type: "spring" }}
                className="w-3 h-3 rounded-full bg-primary shadow-lg shadow-primary/50"
              />
            </div>

            <h1 className="text-5xl font-bold tracking-tight sm:text-6xl md:text-7xl drop-shadow-lg">
              {/* Первая строка - эффект подключения */}
              <TechRiderAnimation delay={0.2} className="block mb-2">
                <PowerUpEffect delay={0.3}>
                  <AnimatedGradientText className="drop-shadow-md">
                    Успех любого
                  </AnimatedGradientText>
                </PowerUpEffect>
              </TechRiderAnimation>
              
              <TechRiderAnimation delay={0.5} className="block mb-2">
                <PowerUpEffect delay={0.6}>
                  <AnimatedGradientText className="drop-shadow-md">
                    мероприятия
                  </AnimatedGradientText>
                </PowerUpEffect>
              </TechRiderAnimation>

              {/* Вторая строка - волновая анимация */}
              <div className="block mt-4 mb-2">
                <WaveText
                  delay={0.8}
                  className="text-white drop-shadow-md text-4xl sm:text-5xl md:text-6xl"
                >
                  обеспечен при правильном выборе
                </WaveText>
              </div>

              {/* Третья строка - типографский эффект + блеск */}
              <div className="block mt-4">
                <TextReveal delay={1.2}>
                  <div className="relative">
                    <ShimmerText className="drop-shadow-md text-4xl sm:text-5xl md:text-6xl">
                      <TypewriterEffect
                        words={["технического подрядчика!"]}
                        typingSpeed={80}
                        delayBetweenWords={5000}
                        className="text-white font-bold"
                        cursorClassName="text-primary ml-1"
                      />
                    </ShimmerText>
                    
                    {/* Иконки техники вокруг */}
                    <motion.div
                      className="absolute -right-8 top-1/2 -translate-y-1/2 hidden lg:block"
                      initial={{ opacity: 0, rotate: -180, scale: 0 }}
                      animate={{ opacity: 1, rotate: 0, scale: 1 }}
                      transition={{ delay: 2, type: "spring", stiffness: 200 }}
                    >
                      <Zap className="h-8 w-8 text-primary" />
                    </motion.div>
                    <motion.div
                      className="absolute -left-8 top-1/2 -translate-y-1/2 hidden lg:block"
                      initial={{ opacity: 0, rotate: 180, scale: 0 }}
                      animate={{ opacity: 1, rotate: 0, scale: 1 }}
                      transition={{ delay: 2.2, type: "spring", stiffness: 200 }}
                    >
                      <AudioLines className="h-8 w-8 text-primary" />
                    </motion.div>
                  </div>
                </TextReveal>
              </div>
            </h1>
          </div>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 20, filter: "blur(10px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 1, delay: 1.5, ease: [0.16, 1, 0.3, 1] }}
            className="mb-10 text-xl text-white/90 sm:text-2xl drop-shadow-lg"
          >
            Чистый и разборчивый звук на всей площадке, грамотно направленный свет
            с нужными оттенками в нужное время – основа впечатления гостей от
            мероприятия.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 30, filter: "blur(10px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.8, delay: 1.8, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col items-center justify-center gap-4 sm:flex-row"
          >
            <Dialog>
              <DialogTrigger asChild>
                <Button size="lg" className="group gap-2">
                  Отправить заявку
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Отправить заявку на услуги</DialogTitle>
                  <DialogDescription>
                    Заполните форму, и мы свяжемся с вами в ближайшее время
                  </DialogDescription>
                </DialogHeader>
                <ContactForm />
              </DialogContent>
            </Dialog>

            <Button size="lg" variant="outline" asChild>
              <Link href="/equipment">
                Посмотреть оборудование
              </Link>
            </Button>
          </motion.div>

        </div>
      </motion.div>

      {/* Gradient overlay */}
      <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-background to-transparent" />
    </section>
  )
}

