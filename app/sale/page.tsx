"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ArrowRight, Tag } from "lucide-react"
import Link from "next/link"
import { motion } from "framer-motion"
import { Breadcrumbs } from "@/components/Breadcrumbs"

const saleItems = [
  {
    title: "Усилители RAM Audio DQX 2.4, 5.5, 7.0",
    description: "Профессиональные усилители мощности в отличном состоянии",
    href: "/sale/ram-audio-dqx",
    price: "По запросу",
  },
  {
    title: "Линейный массив D.A.S. Aero 38",
    description: "Высококачественная система звукоусиления",
    href: "/sale/das-aero-38",
    price: "По запросу",
  },
  {
    title: "Контроллер BSS FDS 366T",
    description: "Профессиональный процессор сигналов",
    href: "/sale/bss-fds-366t",
    price: "По запросу",
  },
]

export default function SalePage() {
  return (
    <div className="container py-12 md:py-20">
      <Breadcrumbs items={[{ label: "Распродажа" }]} className="mb-6" />
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="mb-12"
      >
        <div className="flex items-center gap-3 mb-6">
          <Tag className="h-8 w-8 text-primary" />
          <h1 className="text-4xl md:text-5xl font-bold">
            Распродажа оборудования для мероприятия
          </h1>
        </div>
        <p className="text-xl text-muted-foreground max-w-3xl">
          Профессиональное оборудование по выгодным ценам
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
        {saleItems.map((item, index) => (
          <motion.div
            key={item.href}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
          >
            <Card className="h-full hover:shadow-lg transition-shadow">
              <div className="h-2 bg-gradient-to-r from-primary to-primary/80" />
              <CardHeader>
                <CardTitle className="text-xl">{item.title}</CardTitle>
                <CardDescription>{item.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between mb-4">
                  <p className="text-2xl font-bold text-primary">{item.price}</p>
                </div>
                <Button asChild className="w-full">
                  <Link href={item.href}>
                    Подробнее
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="bg-muted/50 rounded-lg p-8 text-center"
      >
        <h2 className="text-2xl font-bold mb-4">Интересует что-то конкретное?</h2>
        <p className="text-muted-foreground mb-6">
          Свяжитесь с нами для уточнения деталей и условий покупки
        </p>
        <Button size="lg" asChild>
          <Link href="/contacts">Связаться с нами</Link>
        </Button>
      </motion.div>
    </div>
  )
}

