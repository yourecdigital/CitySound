"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Users, Award, Clock, CheckCircle2 } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { AnimatedNumbers } from "@/components/animated/AnimatedNumbers"

const stats = [
  { icon: Users, label: "Клиентов", value: "500+", description: "Довольных заказчиков" },
  { icon: Award, label: "Лет опыта", value: "15+", description: "На рынке проката" },
  { icon: Clock, label: "Мероприятий", value: "1000+", description: "Успешно проведено" },
  { icon: CheckCircle2, label: "Гарантия", value: "100%", description: "Качество услуг" },
]

function IconCard({ stat, index, Icon }: { stat: typeof stats[0], index: number, Icon: typeof Users }) {
  const [hasAnimated, setHasAnimated] = useState(false)

  const handleMouseEnter = () => {
    if (!hasAnimated) {
      setHasAnimated(true)
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      onMouseEnter={handleMouseEnter}
      className="h-full"
    >
      <Card className="text-center hover:shadow-lg transition-shadow h-full">
        <CardHeader>
          <motion.div
            animate={hasAnimated ? { scale: 1.1, rotate: 360 } : { scale: 1, rotate: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Icon className="h-12 w-12 mx-auto mb-4 text-primary" />
          </motion.div>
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
    </motion.div>
  )
}

export function StatsSection() {
  return (
    <section className="py-20 bg-gradient-to-br from-primary/5 to-secondary/5">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Мы в цифрах
          </h2>
          <p className="text-muted-foreground text-lg">
            Опыт и результаты нашей работы
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => {
            const Icon = stat.icon
            return (
              <IconCard key={stat.label} stat={stat} index={index} Icon={Icon} />
            )
          })}
        </div>
      </div>
    </section>
  )
}

