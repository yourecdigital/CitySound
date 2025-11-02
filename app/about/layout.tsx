import type { Metadata } from "next"
import { COMPANY_INFO } from "@/lib/constants"

export const metadata: Metadata = {
  title: "О компании",
  description: `Компания ${COMPANY_INFO.name} - профессиональный прокат концертного оборудования в Нижнем Новгороде. Опыт работы более 15 лет.`,
}

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}


