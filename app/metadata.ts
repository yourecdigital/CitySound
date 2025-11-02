import type { Metadata } from "next"

export const siteConfig = {
  name: "СитиСаунд",
  description:
    "Профессиональный прокат звукового, светового оборудования и сценических конструкций для мероприятий в Нижнем Новгороде",
  url: "https://citysound.ru",
  ogImage: "https://citysound.ru/og-image.jpg",
  links: {
    email: "zakaz@citysound.ru",
    phone: "+79302748888",
    address: "Нижний Новгород, ул. Снежная, 44",
  },
}

export const defaultMetadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.name,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: [
    "прокат звукового оборудования",
    "прокат светового оборудования",
    "аренда сцены",
    "концертное оборудование",
    "Нижний Новгород",
    "СитиСаунд",
    "звукоусиление",
    "светодиодные экраны",
  ],
  authors: [
    {
      name: "СитиСаунд",
    },
  ],
  creator: "СитиСаунд",
  openGraph: {
    type: "website",
    locale: "ru_RU",
    url: siteConfig.url,
    title: siteConfig.name,
    description: siteConfig.description,
    siteName: siteConfig.name,
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.name,
    description: siteConfig.description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
}


