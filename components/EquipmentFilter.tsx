"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Volume2, Lightbulb, Video, Mic } from "lucide-react"
import Link from "next/link"
import { motion } from "framer-motion"

const categories = [
  {
    id: "all",
    name: "Все",
    icon: null,
  },
  {
    id: "sound",
    name: "Звук",
    icon: Volume2,
    href: "/equipment/sound",
  },
  {
    id: "light",
    name: "Свет",
    icon: Lightbulb,
    href: "/equipment/light",
  },
  {
    id: "led",
    name: "LED-экраны",
    icon: Video,
    href: "/equipment/led-screens",
  },
  {
    id: "scenes",
    name: "Сцены",
    icon: Mic,
    href: "/equipment/scenes-podiums",
  },
]

export function EquipmentFilter() {
  const [activeFilter, setActiveFilter] = useState("all")

  return (
    <div className="flex flex-wrap gap-2 mb-8">
      {categories.map((category) => {
        const Icon = category.icon
        return (
          <Button
            key={category.id}
            variant={activeFilter === category.id ? "default" : "outline"}
            onClick={() => setActiveFilter(category.id)}
            className="gap-2"
            asChild={category.href ? true : false}
          >
            {category.href ? (
              <Link href={category.href}>
                {Icon && <Icon className="h-4 w-4" />}
                {category.name}
              </Link>
            ) : (
              <>
                {Icon && <Icon className="h-4 w-4" />}
                {category.name}
              </>
            )}
          </Button>
        )
      })}
    </div>
  )
}


