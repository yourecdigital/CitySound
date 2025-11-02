"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Check } from "lucide-react"
import Link from "next/link"

interface PricingCardProps {
  title: string
  description: string
  price?: string
  features: string[]
  highlight?: boolean
  href?: string
}

export function PricingCard({
  title,
  description,
  price,
  features,
  highlight = false,
  href,
}: PricingCardProps) {
  return (
    <Card className={`relative h-full ${highlight ? 'border-primary border-2' : ''}`}>
      {highlight && (
        <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-primary text-primary-foreground rounded-full text-sm font-semibold">
          Популярно
        </div>
      )}
      <CardHeader>
        <CardTitle className="text-2xl">{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
        {price && (
          <div className="mt-4">
            <span className="text-3xl font-bold">{price}</span>
          </div>
        )}
      </CardHeader>
      <CardContent>
        <ul className="space-y-3 mb-6">
          {features.map((feature, index) => (
            <li key={index} className="flex items-start gap-2">
              <Check className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
              <span className="text-sm">{feature}</span>
            </li>
          ))}
        </ul>
        {href && (
          <Button className="w-full" asChild>
            <Link href={href}>Подробнее</Link>
          </Button>
        )}
      </CardContent>
    </Card>
  )
}


