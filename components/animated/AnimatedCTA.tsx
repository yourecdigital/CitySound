"use client"

import { motion } from "framer-motion"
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
import { ArrowRight } from "lucide-react"
import Link from "next/link"
import { StaggerAnimation, StaggerItem } from "@/components/animated/StaggerAnimation"

interface AnimatedCTAProps {
  title: string
  description: string
  primaryAction?: {
    label: string
    href: string
  }
  secondaryAction?: {
    label: string
    onClick?: () => void
  }
  variant?: "default" | "gradient"
}

export function AnimatedCTA({
  title,
  description,
  primaryAction,
  secondaryAction,
  variant = "default",
}: AnimatedCTAProps) {
  const bgClass = variant === "gradient"
    ? "bg-gradient-to-r from-primary to-primary/80 text-primary-foreground"
    : "bg-muted/50"

  return (
    <section className={`py-20 ${bgClass}`}>
      <div className="container">
        <StaggerAnimation className="text-center max-w-2xl mx-auto">
          <StaggerItem>
            <motion.h2
              className="text-3xl md:text-4xl font-bold mb-4"
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              {title}
            </motion.h2>
          </StaggerItem>
          <StaggerItem>
            <p className="text-lg mb-8 opacity-90">
              {description}
            </p>
          </StaggerItem>
          <StaggerItem>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              {primaryAction && (
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Button size="lg" variant={variant === "gradient" ? "secondary" : "default"} asChild>
                    <Link href={primaryAction.href}>
                      {primaryAction.label}
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </motion.div>
              )}
              {secondaryAction && (
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {secondaryAction.onClick ? (
                    <Button
                      size="lg"
                      variant={variant === "gradient" ? "outline" : "outline"}
                      className={variant === "gradient" ? "bg-transparent border-white text-white hover:bg-white/10" : ""}
                      onClick={secondaryAction.onClick}
                    >
                      {secondaryAction.label}
                    </Button>
                  ) : (
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button
                          size="lg"
                          variant={variant === "gradient" ? "outline" : "outline"}
                          className={variant === "gradient" ? "bg-transparent border-white text-white hover:bg-white/10" : ""}
                        >
                          {secondaryAction.label}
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
                  )}
                </motion.div>
              )}
            </div>
          </StaggerItem>
        </StaggerAnimation>
      </div>
    </section>
  )
}

