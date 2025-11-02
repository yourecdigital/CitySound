"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { ContactForm } from "@/components/ContactForm"
import { Testimonials } from "@/components/Testimonials"
import { StatsSection } from "@/components/StatsSection"
import { FAQ } from "@/components/FAQ"
import { AnimatedHero } from "@/components/hero/AnimatedHero"
import { AnimatedCard } from "@/components/animated/AnimatedCard"
import { HoverBorderGradient } from "@/components/animated/HoverBorderGradient"
import { StaggerAnimation, StaggerItem } from "@/components/animated/StaggerAnimation"
import { AnimatedCTA } from "@/components/animated/AnimatedCTA"
import { 
  Volume2, 
  Lightbulb, 
  Video, 
  Mic, 
  CheckCircle2, 
  Users, 
  Award,
  ArrowRight 
} from "lucide-react"
import Link from "next/link"
import { motion } from "framer-motion"

const equipmentCategories = [
  {
    icon: Volume2,
    title: "Звуковое оборудование",
    description: "Профессиональные системы звукоусиления мировых брендов",
    href: "/equipment/sound",
    color: "text-blue-600",
  },
  {
    icon: Lightbulb,
    title: "Световое оборудование",
    description: "Современные системы освещения для любого мероприятия",
    href: "/equipment/light",
    color: "text-yellow-600",
  },
  {
    icon: Video,
    title: "Светодиодные экраны",
    description: "LED-экраны и видеостены для ярких визуальных эффектов",
    href: "/equipment/led-screens",
    color: "text-green-600",
  },
  {
    icon: Mic,
    title: "Сцены и подиумы",
    description: "Мобильные конструкции для любых площадок",
    href: "/equipment/scenes-podiums",
    color: "text-purple-600",
  },
]

const advantages = [
  {
    icon: CheckCircle2,
    title: "Профессиональное оборудование",
    description: "Только проверенные мировые бренды",
  },
  {
    icon: Users,
    title: "Опытная команда",
    description: "Специалисты с многолетним опытом",
  },
  {
    icon: Award,
    title: "Гарантия качества",
    description: "Четкий регламент и безопасность",
  },
]

export default function Home() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <AnimatedHero />

      {/* Equipment Categories */}
      <section className="py-20 bg-muted/30">
        <div className="container">
          <StaggerAnimation className="text-center mb-12">
            <StaggerItem>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Наше оборудование
              </h2>
            </StaggerItem>
            <StaggerItem>
              <p className="text-muted-foreground text-lg">
                Профессиональная техника ведущих мировых производителей
              </p>
            </StaggerItem>
          </StaggerAnimation>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {equipmentCategories.map((category, index) => {
              const Icon = category.icon
              return (
                <StaggerItem key={category.href}>
                  <AnimatedCard delay={index * 0.1}>
                    <HoverBorderGradient>
                      <Card className="h-full border-0 bg-transparent cursor-pointer group">
                        <CardHeader>
                          <motion.div
                            whileHover={{ scale: 1.1, rotate: 5 }}
                            transition={{ type: "spring", stiffness: 300 }}
                          >
                            <Icon className={`h-12 w-12 ${category.color} mb-4`} />
                          </motion.div>
                          <CardTitle>{category.title}</CardTitle>
                          <CardDescription>{category.description}</CardDescription>
                        </CardHeader>
                        <CardContent>
                          <Button variant="ghost" asChild className="w-full group-hover:bg-primary/10 transition-colors">
                            <Link href={category.href}>
                              Подробнее
                              <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                            </Link>
                          </Button>
                        </CardContent>
                      </Card>
                    </HoverBorderGradient>
                  </AnimatedCard>
                </StaggerItem>
              )
            })}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <StatsSection />

      {/* Advantages */}
      <section className="py-20">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Почему выбирают нас
            </h2>
            <p className="text-muted-foreground text-lg">
              Мы избавляем организаторов от головной боли, а зрителям дарим приятные впечатления
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {advantages.map((advantage, index) => {
              const Icon = advantage.icon
              return (
                <AnimatedCard key={advantage.title} delay={index * 0.1}>
                  <HoverBorderGradient>
                    <Card className="text-center h-full border-0 bg-transparent">
                      <CardHeader>
                        <motion.div
                          whileHover={{ scale: 1.1, rotate: 5 }}
                          transition={{ type: "spring", stiffness: 300 }}
                          className="inline-block"
                        >
                          <Icon className="h-12 w-12 mx-auto mb-4 text-primary" />
                        </motion.div>
                        <CardTitle>{advantage.title}</CardTitle>
                        <CardDescription>{advantage.description}</CardDescription>
                      </CardHeader>
                    </Card>
                  </HoverBorderGradient>
                </AnimatedCard>
              )
            })}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <Testimonials />

      {/* FAQ */}
      <FAQ />

      {/* CTA Section */}
      <AnimatedCTA
        title="Готовы начать работу?"
        description="Свяжитесь с нами для консультации и расчета стоимости оборудования для вашего мероприятия"
        primaryAction={{
          label: "Связаться с нами",
          href: "/contacts",
        }}
        secondaryAction={{
          label: "Отправить заявку",
        }}
        variant="gradient"
      />
    </div>
  )
}

