"use client"

import { Header } from "@/components/Header"
import { Footer } from "@/components/Footer"
import { Toaster } from "@/components/ui/toaster"
import { BackToTopButton } from "@/components/BackToTopButton"
import { PagePreloader } from "@/components/preloader/PagePreloader"
import { MultiMessengerButton } from "@/components/MultiMessengerButton"
import { Analytics } from "@/components/Analytics"
import { PreloaderProvider, ContentWrapper } from "@/components/preloader/ContentWrapper"

export function ClientLayout({ children }: { children: React.ReactNode }) {
  return (
    <PreloaderProvider>
      <PagePreloader />
      <ContentWrapper>
        <Header />
        <main className="min-h-screen">{children}</main>
        <Footer />
        <BackToTopButton />
        <Analytics />
        <Toaster />
      </ContentWrapper>
      {/* Мультикнопка вне ContentWrapper чтобы была видна всегда */}
      <MultiMessengerButton />
    </PreloaderProvider>
  )
}

