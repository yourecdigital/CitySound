import type { Metadata } from "next"
import { siteConfig } from "@/app/metadata"

interface SEOHeadProps {
  title?: string
  description?: string
  image?: string
  url?: string
}

export function generateMetadata({
  title,
  description,
  image,
  url,
}: SEOHeadProps): Metadata {
  const pageTitle = title ? `${title} | ${siteConfig.name}` : siteConfig.name
  const pageDescription = description || siteConfig.description
  const pageImage = image || siteConfig.ogImage
  const pageUrl = url || siteConfig.url

  return {
    title: pageTitle,
    description: pageDescription,
    openGraph: {
      title: pageTitle,
      description: pageDescription,
      url: pageUrl,
      siteName: siteConfig.name,
      images: [
        {
          url: pageImage,
          width: 1200,
          height: 630,
        },
      ],
      locale: "ru_RU",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: pageTitle,
      description: pageDescription,
      images: [pageImage],
    },
  }
}


