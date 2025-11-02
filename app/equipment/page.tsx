"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Volume2, Lightbulb, Video, Mic, ArrowRight } from "lucide-react"
import Link from "next/link"
import { motion } from "framer-motion"
import { Breadcrumbs } from "@/components/Breadcrumbs"
import { AnimatedPageHeader } from "@/components/animated/AnimatedPageHeader"
import { AnimatedCard } from "@/components/animated/AnimatedCard"
import { HoverBorderGradient } from "@/components/animated/HoverBorderGradient"
import { StaggerAnimation, StaggerItem } from "@/components/animated/StaggerAnimation"

const categories = [
  {
    icon: Volume2,
    title: "Звук",
    description: "Профессиональные системы звукоусиления мировых брендов Martin Audio, D.A.S. и других",
    href: "/equipment/sound",
    color: "from-blue-500 to-blue-600",
  },
  {
    icon: Lightbulb,
    title: "Свет",
    description: "Современные системы освещения для любого формата мероприятия",
    href: "/equipment/light",
    color: "from-yellow-500 to-yellow-600",
  },
  {
    icon: Video,
    title: "Светодиодные экраны",
    description: "LED-экраны и видеостены для ярких визуальных эффектов",
    href: "/equipment/led-screens",
    color: "from-green-500 to-green-600",
  },
  {
    icon: Mic,
    title: "Сцены, подиумы",
    description: "Мобильные сценические конструкции для любых площадок",
    href: "/equipment/scenes-podiums",
    color: "from-purple-500 to-purple-600",
  },
]

export default function EquipmentPage() {
  return (
    <div className="container py-12 md:py-20">
      <Breadcrumbs items={[{ label: "Оборудование" }]} className="mb-6" />
      <AnimatedPageHeader
        title="Оборудование компании Ситисаунд"
        description="Успех мероприятия во многом – это качественный свет, звук и видеоряду, то, что дарит эмоции гостям праздника. Поэтому компания СитиСаунд делает ставку на профессиональную технику ведущих мировых производителей."
      />

      <StaggerAnimation>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
          {categories.map((category, index) => {
            const Icon = category.icon
            return (
              <StaggerItem key={category.href}>
                <AnimatedCard delay={index * 0.1}>
                  <HoverBorderGradient>
                    <Card className="h-full border-0 bg-transparent group overflow-hidden">
                      <motion.div
                        className={`h-2 bg-gradient-to-r ${category.color}`}
                        whileHover={{ scaleY: 1.5 }}
                        transition={{ type: "spring", stiffness: 300 }}
                      />
                      <CardHeader>
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="flex items-center gap-4 mb-4">
                              <motion.div
                                whileHover={{ scale: 1.1, rotate: 5 }}
                                transition={{ type: "spring", stiffness: 300 }}
                                className={`p-3 rounded-lg bg-gradient-to-r ${category.color} text-white`}
                              >
                                <Icon className="h-6 w-6" />
                              </motion.div>
                              <CardTitle className="text-2xl">{category.title}</CardTitle>
                            </div>
                            <CardDescription className="text-base">
                              {category.description}
                            </CardDescription>
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                          <Button asChild className="w-full group-hover:bg-primary/90">
                            <Link href={category.href}>
                              Подробнее
                              <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                            </Link>
                          </Button>
                        </motion.div>
                      </CardContent>
                    </Card>
                  </HoverBorderGradient>
                </AnimatedCard>
              </StaggerItem>
            )
          })}
        </div>
      </StaggerAnimation>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="bg-muted/50 rounded-lg p-8"
      >
        <h2 className="text-2xl font-bold mb-4">О нашем оборудовании</h2>
        <p className="text-muted-foreground leading-relaxed mb-4">
          Оборудование для технического оснащения вашего праздника можно взять в аренду, а можно воспользоваться услугами наших менеджеров, 
          художников по свету и звукорежиссеров и заказать организацию мероприятия от и до.
        </p>
        <p className="text-muted-foreground leading-relaxed">
          Предварительно мы согласовываем техническое задание и тайминг, учитывая ваши требования и райдеры звёзд. Штат классных, по-настоящему 
          профессиональных и ответственных специалистов – гордость компании СитиСаунд, безопасность при монтаже оборудования и сценических конструкций, 
          отсутствие сбоев во время шоу, спокойствие организаторов, уникальные спецэффекты и яркие впечатления гостей!
        </p>
      </motion.div>
    </div>
  )
}

