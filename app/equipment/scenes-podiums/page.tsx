"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Layers, Box } from "lucide-react"
import { motion } from "framer-motion"
import { Breadcrumbs } from "@/components/Breadcrumbs"

const equipment = [
  {
    icon: Layers,
    title: "Мобильные сцены",
    description: "Сборно-разборные сценические конструкции различных размеров",
  },
  {
    icon: Box,
    title: "Подиумы",
    description: "Модульные подиумы для выступлений и презентаций",
  },
]

export default function ScenesPodiumsPage() {
  return (
    <div className="container py-12 md:py-20">
      <Breadcrumbs
        items={[
          { label: "Оборудование", href: "/equipment" },
          { label: "Сцены, подиумы" },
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
          Сцены и подиумы
        </h1>
        <p className="text-xl text-muted-foreground max-w-3xl">
          Мобильные сценические конструкции для любых площадок и мероприятий
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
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


