"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Volume2, Mic, Radio } from "lucide-react"
import { motion } from "framer-motion"
import { Breadcrumbs } from "@/components/Breadcrumbs"

const equipment = [
  {
    icon: Volume2,
    title: "Линейные массивы",
    description: "Профессиональные системы звукоусиления Martin Audio, D.A.S.",
  },
  {
    icon: Mic,
    title: "Микрофоны",
    description: "Радиомикрофоны, проводные микрофоны для вокала и инструментов",
  },
  {
    icon: Radio,
    title: "Микшерские консоли",
    description: "Цифровые микшеры Avid Profile, Midas PRO2C-IP-SET, Yamaha CL5",
  },
]

export default function SoundEquipmentPage() {
  return (
    <div className="container py-12 md:py-20">
      <Breadcrumbs
        items={[
          { label: "Оборудование", href: "/equipment" },
          { label: "Звук" },
        ]}
        className="mb-6"
      />
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="mb-12"
      >
        <h1 className="text-4xl md:text-5xl font-bold mb-6">
          Звуковое оборудование
        </h1>
        <p className="text-xl text-muted-foreground max-w-3xl">
          Профессиональные системы звукоусиления мировых брендов Martin Audio, D.A.S. и других ведущих производителей
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {equipment.map((item, index) => {
          const Icon = item.icon
          return (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Card className="h-full hover:shadow-lg transition-shadow">
                <CardHeader>
                  <Icon className="h-12 w-12 text-primary mb-4" />
                  <CardTitle>{item.title}</CardTitle>
                  <CardDescription>{item.description}</CardDescription>
                </CardHeader>
              </Card>
            </motion.div>
          )
        })}
      </div>
    </div>
  )
}

