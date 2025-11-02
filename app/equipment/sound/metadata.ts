import type { Metadata } from "next"
import { generatePageMetadata } from "@/lib/seo"

export const metadata: Metadata = generatePageMetadata({
  title: "Звуковое оборудование",
  description:
    "Профессиональные системы звукоусиления мировых брендов Martin Audio, D.A.S. и других ведущих производителей. Аренда звукового оборудования в Нижнем Новгороде.",
  path: "/equipment/sound",
})


