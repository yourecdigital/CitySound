"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Phone, Mail, MapPin, Clock } from "lucide-react"
import { motion } from "framer-motion"
import { ContactForm } from "@/components/ContactForm"
import { Breadcrumbs } from "@/components/Breadcrumbs"
import { Map } from "@/components/Map"
import { AnimatedPageHeader } from "@/components/animated/AnimatedPageHeader"
import { AnimatedCard } from "@/components/animated/AnimatedCard"
import { HoverBorderGradient } from "@/components/animated/HoverBorderGradient"
import { StaggerAnimation, StaggerItem } from "@/components/animated/StaggerAnimation"

export default function ContactsPage() {
  return (
    <div className="container py-12 md:py-20">
      <Breadcrumbs items={[{ label: "Контакты" }]} className="mb-6" />
      <AnimatedPageHeader
        title="Контакты"
        description="Свяжитесь с нами любым удобным способом"
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
        {/* Contact Info */}
        <StaggerAnimation className="space-y-6">
          <StaggerItem>
            <AnimatedCard>
              <HoverBorderGradient>
                <Card className="border-0 bg-transparent">
            <CardHeader>
              <CardTitle>ООО «Сити-Саунд»</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-primary mt-1" />
                <div>
                  <p className="font-medium">Адрес:</p>
                  <p className="text-muted-foreground">
                    603135, г. Нижний Новгород, ул. Снежная, 44
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="h-5 w-5 text-primary mt-1" />
                <div>
                  <p className="font-medium">Телефон:</p>
                  <p className="text-muted-foreground">
                    <a href="tel:+78312479060" className="hover:text-primary">+7 (831) 247-90-60</a>
                    <br />
                    <a href="tel:+79302748888" className="hover:text-primary">+7 (930) 274-88-88</a>
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="h-5 w-5 text-primary mt-1" />
                <div>
                  <p className="font-medium">Email:</p>
                  <p className="text-muted-foreground">
                    <a href="mailto:office@citysound.ru" className="hover:text-primary">office@citysound.ru</a>
                    <br />
                    <a href="mailto:zakaz@citysound.ru" className="hover:text-primary">zakaz@citysound.ru</a>
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="h-5 w-5 text-primary mt-1" />
                <div>
                  <p className="font-medium">Режим работы:</p>
                  <p className="text-muted-foreground">
                    Пн-Пт: с 10:00 до 18:00
                  </p>
                </div>
              </div>
                </CardContent>
              </Card>
            </HoverBorderGradient>
          </AnimatedCard>
        </StaggerItem>

          <StaggerItem>
            <AnimatedCard delay={0.1}>
              <HoverBorderGradient>
                <Card className="border-0 bg-transparent">
                  <CardHeader>
                    <CardTitle>Руководство</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <p className="font-medium mb-1">СЕО</p>
                      <p className="text-muted-foreground">Александр Косарев</p>
                      <p className="text-muted-foreground">
                        <a href="tel:+79107937603" className="hover:text-primary transition-colors">+7 (910) 793-76-03</a>
                      </p>
                      <p className="text-muted-foreground">
                        <a href="mailto:alkos52@mail.ru" className="hover:text-primary transition-colors">alkos52@mail.ru</a>
                      </p>
                    </div>

                    <div>
                      <p className="font-medium mb-1">Исполнительный директор</p>
                      <p className="text-muted-foreground">Андрей Бирюков</p>
                      <p className="text-muted-foreground">
                        <a href="mailto:office@citysound.ru" className="hover:text-primary transition-colors">office@citysound.ru</a>
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </HoverBorderGradient>
            </AnimatedCard>
          </StaggerItem>

          <StaggerItem>
            <AnimatedCard delay={0.2}>
              <HoverBorderGradient>
                <Card className="border-0 bg-transparent">
                  <CardHeader>
                    <CardTitle>По вопросам документооборота</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground mb-2">
                      <a href="mailto:doc@citysound.ru" className="hover:text-primary transition-colors">doc@citysound.ru</a>
                    </p>
                    <p className="text-muted-foreground">
                      <a href="tel:+78312479060" className="hover:text-primary transition-colors">+7 (831) 247-90-60</a>
                    </p>
                    <p className="text-sm text-muted-foreground mt-2">
                      (с 10:00 до 18:00 / Пн-Пт)
                    </p>
                  </CardContent>
                </Card>
              </HoverBorderGradient>
            </AnimatedCard>
          </StaggerItem>
        </StaggerAnimation>

        {/* Contact Form */}
        <AnimatedCard>
          <HoverBorderGradient>
            <Card className="border-0 bg-transparent">
              <CardHeader>
                <CardTitle>Отправить сообщение</CardTitle>
              </CardHeader>
              <CardContent>
                <ContactForm />
              </CardContent>
            </Card>
          </HoverBorderGradient>
        </AnimatedCard>
      </div>

      {/* Map */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <Map />
      </motion.div>
    </div>
  )
}

