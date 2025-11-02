"use client"

import { motion } from "framer-motion"
import { AnimatedTestimonial } from "@/components/animated/AnimatedTestimonial"
import { StaggerAnimation, StaggerItem } from "@/components/animated/StaggerAnimation"

const testimonials = [
  {
    name: "Иван Петров",
    role: "Организатор мероприятий",
    rating: 5,
    content: "Отличная компания! Работали с ними на нескольких мероприятиях. Всегда профессионально, качественное оборудование, пунктуальность. Рекомендую!",
  },
  {
    name: "Мария Смирнова",
    role: "Event-агентство",
    rating: 5,
    content: "СитиСаунд - наши надежные партнеры. Качественное оборудование, опытные специалисты. Всегда можем положиться на них при организации крупных мероприятий.",
  },
  {
    name: "Алексей Козлов",
    role: "Музыкальный продюсер",
    rating: 5,
    content: "Профессиональная команда, отличное звуковое и световое оборудование. Помогли провести концерт на высшем уровне. Спасибо!",
  },
]

export function Testimonials() {
  return (
    <section className="py-20 bg-muted/30">
      <div className="container">
        <StaggerAnimation className="text-center mb-12">
          <StaggerItem>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Отзывы наших клиентов
            </h2>
          </StaggerItem>
          <StaggerItem>
            <p className="text-muted-foreground text-lg">
              Мнения тех, кто уже работал с нами
            </p>
          </StaggerItem>
        </StaggerAnimation>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <AnimatedTestimonial
              key={index}
              testimonial={testimonial}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  )
}


