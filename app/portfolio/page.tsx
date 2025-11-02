"use client"

import { Card, CardContent } from "@/components/ui/card"
import { motion } from "framer-motion"
import { Breadcrumbs } from "@/components/Breadcrumbs"
import { AnimatedPageHeader } from "@/components/animated/AnimatedPageHeader"
import { AnimatedCard } from "@/components/animated/AnimatedCard"
import { HoverBorderGradient } from "@/components/animated/HoverBorderGradient"
import { StaggerAnimation, StaggerItem } from "@/components/animated/StaggerAnimation"

const portfolioItems = [
  {
    title: "Концерт в Нижнем Новгороде",
    description: "Полное техническое оснащение концерта",
    category: "Концерт",
    image: "/placeholder-1.jpg",
  },
  {
    title: "Корпоративное мероприятие",
    description: "Световое и звуковое оформление",
    category: "Корпоратив",
    image: "/placeholder-2.jpg",
  },
  {
    title: "Фестиваль",
    description: "Комплексное техническое обеспечение",
    category: "Фестиваль",
    image: "/placeholder-3.jpg",
  },
  {
    title: "Выставка",
    description: "Мобильная сцена и LED-экраны",
    category: "Выставка",
    image: "/placeholder-4.jpg",
  },
  {
    title: "Свадебное торжество",
    description: "Полное техническое оснащение",
    category: "Свадьба",
    image: "/placeholder-5.jpg",
  },
  {
    title: "Театральное представление",
    description: "Профессиональное световое оформление",
    category: "Театр",
    image: "/placeholder-6.jpg",
  },
]

export default function PortfolioPage() {
  return (
    <div className="container py-12 md:py-20">
      <Breadcrumbs items={[{ label: "Портфолио" }]} className="mb-6" />
      <AnimatedPageHeader
        title="Портфолио компании Ситисаунд"
        description="Успешно реализованные проекты с использованием профессионального оборудования"
      />

      <StaggerAnimation>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {portfolioItems.map((item, index) => (
            <StaggerItem key={item.title}>
              <AnimatedCard delay={index * 0.1} hoverScale={1.02}>
                <HoverBorderGradient>
                  <Card className="overflow-hidden border-0 bg-transparent cursor-pointer group h-full">
                    <div className="aspect-video bg-muted relative overflow-hidden">
                      <motion.div
                        className="absolute inset-0 bg-gradient-to-br from-primary/20 to-secondary/20"
                        whileHover={{ scale: 1.1 }}
                        transition={{ duration: 0.3 }}
                      >
                        <div className="absolute inset-0 flex items-center justify-center">
                          <p className="text-muted-foreground">Изображение</p>
                        </div>
                      </motion.div>
                      <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileHover={{ opacity: 1, scale: 1 }}
                        className="absolute top-4 right-4 px-3 py-1 bg-background/90 backdrop-blur rounded-full text-sm font-medium"
                      >
                        {item.category}
                      </motion.div>
                    </div>
                    <CardContent className="p-6">
                      <motion.h3
                        className="font-semibold text-lg mb-2 group-hover:text-primary transition-colors"
                        whileHover={{ x: 5 }}
                      >
                        {item.title}
                      </motion.h3>
                      <p className="text-muted-foreground text-sm">
                        {item.description}
                      </p>
                    </CardContent>
                  </Card>
                </HoverBorderGradient>
              </AnimatedCard>
            </StaggerItem>
          ))}
        </div>
      </StaggerAnimation>
    </div>
  )
}

