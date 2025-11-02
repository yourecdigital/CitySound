"use client"

import { Button } from "@/components/ui/button"
import { MessageCircle } from "lucide-react"
import { COMPANY_INFO } from "@/lib/constants"
import { normalizePhone } from "@/lib/format-phone"

export function WhatsAppButton() {
  const phoneNumber = normalizePhone(COMPANY_INFO.phone)
  const whatsappUrl = `https://wa.me/${phoneNumber}`

  return (
    <Button
      asChild
      size="sm"
      variant="outline"
      className="gap-2"
    >
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Написать в WhatsApp"
      >
        <MessageCircle className="h-4 w-4" />
        <span className="hidden sm:inline">WhatsApp</span>
      </a>
    </Button>
  )
}


