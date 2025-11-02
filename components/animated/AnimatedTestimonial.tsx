"use client"

import { motion } from "framer-motion"
import { Quote } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { cn } from "@/lib/utils"

interface Testimonial {
  name: string
  role: string
  content: string
  rating?: number
}

interface AnimatedTestimonialProps {
  testimonial: Testimonial
  index: number
  className?: string
}

export function AnimatedTestimonial({
  testimonial,
  index,
  className,
}: AnimatedTestimonialProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ scale: 1.02, y: -5 }}
      className={cn("h-full", className)}
    >
      <Card className="h-full hover:shadow-lg transition-shadow relative overflow-hidden">
        <div className="absolute top-0 right-0 text-primary/10">
          <Quote className="h-24 w-24" />
        </div>
        <CardContent className="p-6 relative z-10">
          {testimonial.rating && (
            <div className="flex gap-1 mb-4">
              {Array.from({ length: testimonial.rating }).map((_, i) => (
                <motion.svg
                  key={i}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: index * 0.1 + i * 0.05 }}
                  className="w-5 h-5 fill-yellow-400 text-yellow-400"
                  viewBox="0 0 20 20"
                >
                  <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                </motion.svg>
              ))}
            </div>
          )}
          <p className="text-muted-foreground mb-4 italic relative z-20">
            {testimonial.content}
          </p>
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold">
              {testimonial.name.charAt(0).toUpperCase()}
            </div>
            <div>
              <p className="font-semibold">{testimonial.name}</p>
              <p className="text-sm text-muted-foreground">{testimonial.role}</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )
}

