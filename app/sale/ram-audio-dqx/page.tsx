"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ArrowLeft, Tag, CheckCircle2 } from "lucide-react"
import Link from "next/link"
import { motion } from "framer-motion"
import { Breadcrumbs } from "@/components/Breadcrumbs"

const features = [
  "Мощность: 2.4, 5.5 или 7.0 кВт",
  "Профессиональное качество",
  "Отличное техническое состояние",
  "Готовы к использованию",
  "Документация прилагается",
]

export default function RamAudioDqxPage() {
  return (
    <div className="container py-12 md:py-20">
      <Breadcrumbs
        items={[
          { label: "Распродажа", href: "/sale" },
          { label: "Усилители RAM Audio DQX" },
        ]}
        className="mb-6"
      />
      
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <Button variant="ghost" asChild className="mb-6">
          <Link href="/sale">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Назад к распродаже
          </Link>
        </Button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          <div>
            <div className="aspect-square bg-muted rounded-lg mb-6 flex items-center justify-center">
              <p className="text-muted-foreground">Изображение товара</p>
            </div>
          </div>

          <div>
            <div className="flex items-center gap-2 mb-4">
              <Tag className="h-5 w-5 text-primary" />
              <span className="text-sm font-medium text-primary">РАСПРОДАЖА</span>
            </div>
            <h1 className="text-3xl md:text-4xl font-bold mb-4">
              Усилители RAM Audio DQX 2.4, 5.5, 7.0
            </h1>
            <p className="text-xl text-primary font-bold mb-6">По запросу</p>
            
            <Card className="mb-6">
              <CardHeader>
                <CardTitle>Описание</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">
                  Профессиональные усилители мощности RAM Audio серии DQX в отличном техническом состоянии. 
                  Доступны модели мощностью 2.4, 5.5 и 7.0 кВт. Идеально подходят для крупных мероприятий 
                  и концертных выступлений.
                </p>
                <div className="space-y-2">
                  {features.map((feature, index) => (
                    <div key={index} className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 text-primary" />
                      <span className="text-sm">{feature}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Button size="lg" className="w-full mb-4" asChild>
              <Link href="/contacts">Связаться для покупки</Link>
            </Button>
            <p className="text-sm text-muted-foreground text-center">
              Уточняйте наличие и стоимость у наших менеджеров
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  )
}


