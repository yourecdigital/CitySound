"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Wrench, Truck, Users, Lightbulb, Volume2, CheckCircle2 } from "lucide-react"
import Link from "next/link"
import { motion } from "framer-motion"
import { Breadcrumbs } from "@/components/Breadcrumbs"
import { AnimatedPageHeader } from "@/components/animated/AnimatedPageHeader"
import { AnimatedCard } from "@/components/animated/AnimatedCard"
import { HoverBorderGradient } from "@/components/animated/HoverBorderGradient"
import { StaggerAnimation, StaggerItem } from "@/components/animated/StaggerAnimation"
import { AnimatedCTA } from "@/components/animated/AnimatedCTA"

const services = [
  {
    icon: Wrench,
    title: "Комплексные решения",
    description: "Полное техническое оснащение вашего мероприятия от разработки концепции до выезда машин с площадки",
    features: [
      "Разработка технического задания",
      "Подбор оборудования",
      "Доставка и монтаж",
      "Техническое сопровождение",
      "Демонтаж и вывоз",
    ],
  },
  {
    icon: Truck,
    title: "Аренда оборудования",
    description: "Возможность взять в аренду только необходимое оборудование",
    features: [
      "Широкий выбор техники",
      "Гибкие сроки аренды",
      "Доставка оборудования",
      "Консультация специалистов",
    ],
  },
  {
    icon: Users,
    title: "Профессиональные специалисты",
    description: "В услуги входят наши менеджеры, художники по свету и звукорежиссеры",
    features: [
      "Опытные звукорежиссеры",
      "Художники по свету",
      "Менеджеры проектов",
      "Технические специалисты",
    ],
  },
]

const process = [
  {
    step: "1",
    title: "Консультация",
    description: "Выясняем все детали мероприятия: дату, место, формат, число зрителей",
    icon: CheckCircle2,
  },
  {
    step: "2",
    title: "Техническое задание",
    description: "Заполняем подробное ТЗ и составляем предложение по технообеспечению",
    icon: Lightbulb,
  },
  {
    step: "3",
    title: "Реализация",
    description: "Доставка, монтаж и техническое сопровождение мероприятия",
    icon: Volume2,
  },
]

export default function ServicesPage() {
  return (
    <div className="container py-12 md:py-20">
      <Breadcrumbs items={[{ label: "Услуги" }]} className="mb-6" />
      <AnimatedPageHeader
        title="Услуги компании Ситисаунд"
        description="Предстоит организация мероприятия? Звоните в компанию СитиСаунд!"
      />

      <div className="mb-16 space-y-6">
        {services.map((service, index) => {
          const Icon = service.icon
          return (
            <AnimatedCard key={service.title} delay={index * 0.1}>
              <HoverBorderGradient>
                <Card className="border-0 bg-transparent hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex items-start gap-4">
                      <motion.div
                        whileHover={{ scale: 1.1, rotate: 5 }}
                        transition={{ type: "spring", stiffness: 300 }}
                        className="p-3 rounded-lg bg-primary/10 text-primary"
                      >
                        <Icon className="h-6 w-6" />
                      </motion.div>
                      <div className="flex-1">
                        <CardTitle className="text-2xl mb-2">{service.title}</CardTitle>
                        <CardDescription className="text-base">
                          {service.description}
                        </CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <StaggerAnimation>
                      <ul className="space-y-2">
                        {service.features.map((feature, idx) => (
                          <StaggerItem key={feature}>
                            <motion.li
                              className="flex items-center gap-2"
                              whileHover={{ x: 5 }}
                              transition={{ type: "spring", stiffness: 300 }}
                            >
                              <CheckCircle2 className="h-4 w-4 text-primary" />
                              <span className="text-muted-foreground">{feature}</span>
                            </motion.li>
                          </StaggerItem>
                        ))}
                      </ul>
                    </StaggerAnimation>
                  </CardContent>
                </Card>
              </HoverBorderGradient>
            </AnimatedCard>
          )
        })}
      </div>

      <StaggerAnimation className="mb-16">
        <StaggerItem>
          <h2 className="text-3xl font-bold mb-8 text-center">Как мы работаем</h2>
        </StaggerItem>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {process.map((item, index) => {
            const Icon = item.icon
            return (
              <StaggerItem key={item.step}>
                <AnimatedCard delay={index * 0.1}>
                  <HoverBorderGradient>
                    <Card className="relative border-0 bg-transparent">
                      <CardHeader>
                        <motion.div
                          whileHover={{ scale: 1.2, rotate: 360 }}
                          transition={{ duration: 0.5 }}
                          className="absolute -top-4 -left-4 w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-lg"
                        >
                          {item.step}
                        </motion.div>
                        <div className="mt-8">
                          <motion.div
                            whileHover={{ scale: 1.1, rotate: 5 }}
                            transition={{ type: "spring", stiffness: 300 }}
                          >
                            <Icon className="h-8 w-8 text-primary mb-4" />
                          </motion.div>
                          <CardTitle>{item.title}</CardTitle>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <p className="text-muted-foreground">{item.description}</p>
                      </CardContent>
                    </Card>
                  </HoverBorderGradient>
                </AnimatedCard>
              </StaggerItem>
            )
          })}
        </div>
      </StaggerAnimation>

      <AnimatedCTA
        title="Готовы начать работу?"
        description="Свяжитесь с нами для консультации и расчета стоимости услуг"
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

