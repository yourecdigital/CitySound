import Link from "next/link"
import { Phone, Mail, MapPin } from "lucide-react"
import { PhoneLink } from "@/components/PhoneLink"
import { EmailLink } from "@/components/EmailLink"
import { COMPANY_INFO } from "@/lib/constants"

export function Footer() {
  return (
    <footer className="border-t bg-muted/40">
      <div className="container py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">СитиСаунд</h3>
            <p className="text-sm text-muted-foreground">
              Профессиональный прокат концертного оборудования в Нижнем Новгороде
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-sm font-semibold mb-4">Навигация</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/about" className="text-muted-foreground hover:text-primary transition-colors">
                  О компании
                </Link>
              </li>
              <li>
                <Link href="/equipment" className="text-muted-foreground hover:text-primary transition-colors">
                  Оборудование
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-muted-foreground hover:text-primary transition-colors">
                  Услуги
                </Link>
              </li>
              <li>
                <Link href="/portfolio" className="text-muted-foreground hover:text-primary transition-colors">
                  Портфолио
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-sm font-semibold mb-4">Контакты</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-2 text-muted-foreground">
                <Phone className="h-4 w-4" />
                <PhoneLink className="hover:text-primary transition-colors" />
              </li>
              <li className="flex items-center gap-2 text-muted-foreground">
                <Mail className="h-4 w-4" />
                <EmailLink className="hover:text-primary transition-colors" />
              </li>
              <li className="flex items-start gap-2 text-muted-foreground">
                <MapPin className="h-4 w-4 mt-0.5" />
                <span>{COMPANY_INFO.address}</span>
              </li>
            </ul>
          </div>

          {/* Additional Links */}
          <div>
            <h4 className="text-sm font-semibold mb-4">Дополнительно</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/sale" className="text-muted-foreground hover:text-primary transition-colors">
                  Распродажа
                </Link>
              </li>
              <li>
                <Link href="/reviews" className="text-muted-foreground hover:text-primary transition-colors">
                  Отзывы
                </Link>
              </li>
              <li>
                <Link href="/contacts" className="text-muted-foreground hover:text-primary transition-colors">
                  Контакты
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t text-center text-sm text-muted-foreground">
          <p>© {new Date().getFullYear()} ООО «Сити-Саунд». Все права защищены.</p>
        </div>
      </div>
    </footer>
  )
}

