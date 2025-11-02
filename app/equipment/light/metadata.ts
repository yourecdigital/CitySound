import type { Metadata } from "next"
import { generatePageMetadata } from "@/lib/seo"

export const metadata: Metadata = generatePageMetadata({
  title: "Световое оборудование",
  description:
    "Современные системы освещения для любого формата мероприятия - от концертов до корпоративных событий. Аренда светового оборудования в Нижнем Новгороде.",
  path: "/equipment/light",
})


