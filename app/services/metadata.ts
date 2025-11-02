import type { Metadata } from "next"
import { generatePageMetadata } from "@/lib/seo"

export const metadata: Metadata = generatePageMetadata({
  title: "Услуги",
  description:
    "Полное техническое оснащение мероприятий, аренда оборудования и услуги профессиональных специалистов. Организация мероприятий от концепции до реализации.",
  path: "/services",
})


