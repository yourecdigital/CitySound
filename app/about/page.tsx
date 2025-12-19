"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { CheckCircle2, Users, Award, Clock, LucideIcon } from "lucide-react"
import { motion } from "framer-motion"
import { Breadcrumbs } from "@/components/Breadcrumbs"
import { EquipmentBrands } from "@/components/EquipmentBrands"
import { AnimatedPageHeader } from "@/components/animated/AnimatedPageHeader"
import { AnimatedCard } from "@/components/animated/AnimatedCard"
import { HoverBorderGradient } from "@/components/animated/HoverBorderGradient"
import { StaggerAnimation, StaggerItem } from "@/components/animated/StaggerAnimation"
import { AnimatedNumbers } from "@/components/animated/AnimatedNumbers"

const principles = [
  {
    icon: CheckCircle2,
    title: "Предусмотрительность и тщательность",
    description: "Мы предусмотрительны и тщательно готовимся к вашему мероприятию. Сначала выясняем всё: дату, место, предполагаемое число зрителей и формат события, запрашиваем техническую документацию и выясняем ваши пожелания. Затем заполняем подробное ТЗ и составляем предложение по технообеспечению, из которого вам понятен каждый этап: от времени приезда артистов до скорости демонтажа оборудования.",
  },
  {
    icon: Award,
    title: "Забота о качестве",
    description: "Мы заботимся, чтобы у наших клиентов было качественное оборудование. Оборудование у нас постоянно обновляется: мы следим за новинками, тестируем их и после этого приобретаем. Мы используем только проверенную собственную технику. Опытные специалисты - штатных классных, по-настоящему профессиональных и ответственных специалистов – гордость компании СитиСаунд, без безопасности при монтаже оборудования и сценических конструкций, отсутствие сбоев во время шоу, спокойствие организаторов, уникальные спецэффекты и яркие впечатления гостей!",
  },
]

const stats = [
  { icon: Users, label: "Клиентов", value: "500+", description: "Довольных заказчиков" },
  { icon: Award, label: "Лет опыта", value: "15+", description: "На рынке проката" },
  { icon: Clock, label: "Мероприятий", value: "1000+", description: "Успешно проведено" },
]

function AnimatedIcon({ 
  Icon, 
  className, 
  rotate = 360 
}: { 
  Icon: LucideIcon
  className?: string
  rotate?: number
}) {
  const [hasAnimated, setHasAnimated] = useState(false)

  const handleMouseEnter = () => {
    if (!hasAnimated) {
      setHasAnimated(true)
    }
  }

  return (
    <motion.div
      onMouseEnter={handleMouseEnter}
      animate={hasAnimated ? { scale: 1.1, rotate } : { scale: 1, rotate: 0 }}
      transition={{ duration: 0.5 }}
    >
      <Icon className={className} />
    </motion.div>
  )
}

export default function AboutPage() {
  return (
    <div className="container py-12 md:py-20">
      <Breadcrumbs items={[{ label: "О компании" }]} className="mb-6" />
      {/* Hero Section */}
      <AnimatedPageHeader
        title="Компания СитиСаунд"
        description="Успех любого мероприятия обеспечен при правильном выборе технического подрядчика!"
        highlight
      />

      {/* Main Content */}
      <section className="mb-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="prose prose-lg max-w-none mb-12"
        >
          <p className="text-lg leading-relaxed mb-6">
            Чистый и разборчивый звук на всей площадке, грамотно направленный свет с нужными оттенками в нужное время – основа впечатления гостей от мероприятия. Четкий регламент и отсутствие вдруг возникающих проблем – сохранённые нервы организаторов. Отсутствие сбоев во время шоу, спокойствие организаторов, уникальные спецэффекты и яркие впечатления гостей!
          </p>
          <p className="text-lg leading-relaxed mb-6">
            Мы избавляем организаторов от головной боли, а зрителям дарим приятные впечатления.
          </p>
        </motion.div>

        <StaggerAnimation>
          <div className="space-y-8">
            {principles.map((principle, index) => {
              const Icon = principle.icon
              return (
                <StaggerItem key={principle.title}>
                  <AnimatedCard delay={index * 0.2}>
                    <HoverBorderGradient>
                      <Card className="border-0 bg-transparent">
                        <CardHeader>
                          <div className="flex items-start gap-4">
                            <AnimatedIcon 
                              Icon={Icon} 
                              className="h-8 w-8 text-primary mt-1"
                              rotate={5}
                            />
                            <div>
                              <CardTitle>{principle.title}</CardTitle>
                            </div>
                          </div>
                        </CardHeader>
                        <CardContent>
                          <p className="text-muted-foreground leading-relaxed">
                            {principle.description}
                          </p>
                        </CardContent>
                      </Card>
                    </HoverBorderGradient>
                  </AnimatedCard>
                </StaggerItem>
              )
            })}
          </div>
        </StaggerAnimation>
      </section>

      {/* Stats */}
      <section className="mb-16">
        <StaggerAnimation>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {stats.map((stat, index) => {
              const Icon = stat.icon
              return (
                <StaggerItem key={stat.label}>
                  <AnimatedCard delay={index * 0.1}>
                    <HoverBorderGradient>
                      <Card className="text-center border-0 bg-transparent">
                        <CardHeader>
                          <AnimatedIcon 
                            Icon={Icon} 
                            className="h-12 w-12 mx-auto mb-4 text-primary"
                            rotate={360}
                          />
                          <CardTitle className="text-3xl mb-2">
                            {stat.value.match(/\d+/) ? (
                              <AnimatedNumbers
                                value={parseInt(stat.value)}
                                suffix={stat.value.replace(/\d+/g, '')}
                              />
                            ) : (
                              stat.value
                            )}
                          </CardTitle>
                          <CardDescription className="text-base">{stat.label}</CardDescription>
                          <p className="text-sm text-muted-foreground mt-2">{stat.description}</p>
                        </CardHeader>
                      </Card>
                    </HoverBorderGradient>
                  </AnimatedCard>
                </StaggerItem>
              )
            })}
          </div>
        </StaggerAnimation>
      </section>

      {/* Equipment Brands */}
      <section>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl font-bold mb-8">Наше оборудование</h2>
          <Card>
            <CardHeader>
              <CardTitle>Профессиональная техника ведущих мировых производителей</CardTitle>
              <CardDescription>
                Звуковое оборудование Martin Audio, конструктивы Europodium, ударные установки DW, Yamaha и TAMA, 
                гитарные комбоусилители Mesa Boogie и Ampeg, цифровые микшерские консоли Avid Profile, Midas PRO2C-IP-SET, 
                Yamaha CL5 – последние приобретения компании.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {["Martin Audio", "Europodium", "DW", "Yamaha", "TAMA", "Mesa Boogie", "Ampeg", "Avid Profile", "Midas", "D.A.S."].map((brand) => (
                  <span
                    key={brand}
                    className="px-4 py-2 bg-muted rounded-full text-sm font-medium"
                  >
                    {brand}
                  </span>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </section>

      <EquipmentBrands />
    </div>
  )
}

