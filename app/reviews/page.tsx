"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Star } from "lucide-react"
import { motion } from "framer-motion"
import { Breadcrumbs } from "@/components/Breadcrumbs"
import { AnimatedPageHeader } from "@/components/animated/AnimatedPageHeader"
import { AnimatedTestimonial } from "@/components/animated/AnimatedTestimonial"
import { StaggerAnimation, StaggerItem } from "@/components/animated/StaggerAnimation"

const reviews = [
  {
    author: "Иван Петров",
    company: "Организатор мероприятий",
    rating: 5,
    text: "Отличная компания! Работали с ними на нескольких мероприятиях. Всегда профессионально, качественное оборудование, пунктуальность. Рекомендую!",
    date: "2024",
  },
  {
    author: "Мария Смирнова",
    company: "Event-агентство",
    rating: 5,
    text: "СитиСаунд - наши надежные партнеры. Качественное оборудование, опытные специалисты. Всегда можем положиться на них при организации крупных мероприятий.",
    date: "2024",
  },
  {
    author: "Алексей Козлов",
    company: "Музыкальный продюсер",
    rating: 5,
    text: "Профессиональная команда, отличное звуковое и световое оборудование. Помогли провести концерт на высшем уровне. Спасибо!",
    date: "2024",
  },
]

export default function ReviewsPage() {
  return (
    <div className="container py-12 md:py-20">
      <Breadcrumbs items={[{ label: "Отзывы" }]} className="mb-6" />
      <AnimatedPageHeader
        title="Отзывы"
        description="Мнения наших клиентов о работе компании СитиСаунд"
      />

      <StaggerAnimation>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((review, index) => (
            <StaggerItem key={index}>
              <AnimatedTestimonial
                testimonial={{
                  name: review.author,
                  role: review.company,
                  content: review.text,
                  rating: review.rating,
                }}
                index={index}
              />
            </StaggerItem>
          ))}
        </div>
      </StaggerAnimation>
    </div>
  )
}

