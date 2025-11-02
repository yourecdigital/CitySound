import type { Metadata } from "next"
import { siteConfig } from "@/app/metadata"

export function generatePageMetadata({
  title,
  description,
  path = "",
}: {
  title?: string
  description?: string
  path?: string
}): Metadata {
  const pageTitle = title
    ? `${title} | ${siteConfig.name}`
    : siteConfig.name

  const pageDescription = description || siteConfig.description
  const pageUrl = `${siteConfig.url}${path}`

  return {
    title: pageTitle,
    description: pageDescription,
    openGraph: {
      title: pageTitle,
      description: pageDescription,
      url: pageUrl,
      siteName: siteConfig.name,
      type: "website",
      locale: "ru_RU",
    },
    twitter: {
      card: "summary_large_image",
      title: pageTitle,
      description: pageDescription,
    },
    alternates: {
      canonical: pageUrl,
    },
  }
}


