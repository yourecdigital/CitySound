"use client"

import Link from "next/link"
import Image from "next/image"
import { useState } from "react"
import { Menu, X, Phone, Mail } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu"
import { cn } from "@/lib/utils"
import { ContactForm } from "@/components/ContactForm"
import { PhoneLink } from "@/components/PhoneLink"
import { EmailLink } from "@/components/EmailLink"
import { COMPANY_INFO } from "@/lib/constants"
import { WhatsAppButton } from "@/components/WhatsAppButton"

const navigationItems = [
  { href: "/about", label: "О компании" },
  { href: "/equipment", label: "Оборудование" },
  { href: "/services", label: "Услуги" },
  { href: "/portfolio", label: "Портфолио" },
  { href: "/sale", label: "Распродажа" },
  { href: "/reviews", label: "Отзывы" },
  { href: "/contacts", label: "Контакты" },
]

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      {/* Top Bar */}
      <div className="border-b bg-muted/40 hidden md:block">
        <div className="container flex h-10 items-center justify-between text-sm">
          <div className="flex items-center gap-4">
            <PhoneLink className="flex items-center gap-2 text-foreground/80 hover:text-primary transition-colors">
              <Phone className="h-4 w-4" />
              <span>{COMPANY_INFO.phone}</span>
            </PhoneLink>
            <EmailLink className="flex items-center gap-2 text-foreground/80 hover:text-primary transition-colors">
              <Mail className="h-4 w-4" />
              <span>{COMPANY_INFO.email}</span>
            </EmailLink>
          </div>
          <div className="flex items-center gap-4">
            <WhatsAppButton />
            <Dialog>
              <DialogTrigger asChild>
                <Button variant="ghost" size="sm">
                  Отправить заявку
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Отправить заявку на услуги</DialogTitle>
                  <DialogDescription>
                    Заполните форму, и мы свяжемся с вами в ближайшее время
                  </DialogDescription>
                </DialogHeader>
                <ContactForm />
              </DialogContent>
            </Dialog>
            <Dialog>
              <DialogTrigger asChild>
                <Button size="sm">Заказать звонок</Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Заказать обратный звонок</DialogTitle>
                  <DialogDescription>
                    Оставьте ваш номер телефона, и мы перезвоним вам
                  </DialogDescription>
                </DialogHeader>
                <ContactForm isCallback={true} />
              </DialogContent>
            </Dialog>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <div className="container flex h-16 items-center justify-between">
        <Link href="/" className="relative h-10 w-32 sm:h-12 sm:w-40 hover:opacity-80 transition-opacity">
          <Image
            src="/logo.png"
            alt="СитиСаунд"
            fill
            className="object-contain"
            priority
            sizes="(max-width: 640px) 128px, 160px"
          />
        </Link>

        {/* Desktop Navigation */}
        <NavigationMenu className="hidden md:flex">
          <NavigationMenuList>
            {navigationItems.map((item) => (
              <NavigationMenuItem key={item.href}>
                <Link href={item.href} legacyBehavior passHref>
                  <NavigationMenuLink
                    className={cn(navigationMenuTriggerStyle(), "bg-transparent")}
                  >
                    {item.label}
                  </NavigationMenuLink>
                </Link>
              </NavigationMenuItem>
            ))}
          </NavigationMenuList>
        </NavigationMenu>

        {/* Mobile Menu Button */}
        <Button
          variant="ghost"
          size="icon"
          className="md:hidden"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? (
            <X className="h-6 w-6" />
          ) : (
            <Menu className="h-6 w-6" />
          )}
        </Button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t bg-background">
          <nav className="container py-4 space-y-2">
            {navigationItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="block px-4 py-2 text-sm font-medium rounded-md hover:bg-accent transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  )
}

