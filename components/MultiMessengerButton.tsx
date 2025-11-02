"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { MessageCircle, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { COMPANY_INFO } from "@/lib/constants"
import { normalizePhone } from "@/lib/format-phone"

// Telegram icon component
function TelegramIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.562 8.193l-1.84 8.69c-.136.604-.48.752-.977.467l-2.698-1.988-1.302 1.25c-.148.148-.272.272-.557.272l.199-2.815 5-4.51c.218-.194-.048-.3-.337-.12l-6.185 3.9-2.662-.835c-.58-.183-.596-.58.12-.875l10.38-4.005c.482-.173.904.11.745.73z" />
    </svg>
  )
}

// WhatsApp icon component
function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.49 1.32 5.01L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91S17.5 2 12.04 2m0 18.33c-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31A8.333 8.333 0 0112.04 3.67c4.6 0 8.33 3.73 8.33 8.33s-3.73 8.33-8.33 8.33" />
      <path d="M17.18 14.12c-.26-.13-1.53-.76-1.77-.84-.24-.09-.41-.14-.58.13-.17.26-.67.84-.82 1.01-.15.17-.3.2-.55.07-.26-.14-1.1-.4-2.09-1.27-.77-.68-1.29-1.53-1.44-1.79-.15-.26-.02-.4.11-.53.11-.11.26-.29.39-.43.13-.15.17-.26.26-.43.09-.18.05-.33-.02-.47-.07-.14-.64-1.56-.88-2.13-.23-.58-.46-.5-.64-.51-.17-.01-.37-.01-.57-.01-.2 0-.51.03-.78.15-.26.12-.46.3-.59.51-.22.35-.33.82-.24 1.28.09.46.44 1.75 1.04 2.96.71 1.46 1.99 2.74 2.4 2.93.41.19.7.11.94-.08.24-.19 1.04-1.22 1.33-1.64.29-.42.58-.35.98-.21.41.14 2.61 1.23 3.06 1.45.45.22.75.33.86.51.11.18.09 1.03-.2 2.01-.3.98-1.72 1.67-2.36 1.71-.64.03-1.13.03-1.46-.18z" />
    </svg>
  )
}

interface MessengerOption {
  name: string
  icon: React.ReactNode
  href: string
  color: string
}

export function MultiMessengerButton() {
  const phoneNumber = normalizePhone(COMPANY_INFO.phone)
  
  const messengers: MessengerOption[] = [
    {
      name: "WhatsApp",
      icon: <WhatsAppIcon className="h-5 w-5" />,
      href: `https://wa.me/${phoneNumber}`,
      color: "bg-[#25D366] hover:bg-[#20BD5A]",
    },
    {
      name: "Telegram",
      icon: <TelegramIcon className="h-5 w-5" />,
      href: `https://t.me/${phoneNumber}`,
      color: "bg-[#0088cc] hover:bg-[#0077b5]",
    },
  ]
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className="fixed bottom-6 right-6 z-[9998]" style={{ position: 'fixed' }}>
      <AnimatePresence>
        {/* Выпадающие кнопки */}
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.8 }}
            transition={{ duration: 0.2, staggerChildren: 0.1 }}
            className="absolute bottom-16 sm:bottom-20 right-0 flex flex-col gap-3 mb-2 sm:mb-3"
          >
            {messengers.map((messenger, index) => (
              <motion.a
                key={messenger.name}
                href={messenger.href}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1, type: "spring", stiffness: 300 }}
                className={cn(
                  "w-12 h-12 sm:w-14 sm:h-14 rounded-full text-white shadow-lg",
                  "flex items-center justify-center",
                  "transition-all duration-200 hover:scale-110 active:scale-95",
                  messenger.color
                )}
                onClick={() => setIsOpen(false)}
                aria-label={messenger.name}
              >
                <span className="flex-shrink-0">{messenger.icon}</span>
              </motion.a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Главная кнопка - адаптивная */}
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        className={cn(
          "w-12 h-12 sm:w-14 sm:h-14 rounded-full shadow-lg",
          "bg-[#dc3545] hover:bg-[#c82333] active:bg-[#bd2130]",
          "text-white flex items-center justify-center",
          "transition-all duration-200",
          "relative overflow-hidden",
          "touch-manipulation"
        )}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        aria-label="Открыть мессенджеры"
      >
        <AnimatePresence mode="wait">
          {isOpen ? (
            <motion.div
              key="close"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <X className="h-5 w-5 sm:h-6 sm:w-6" />
            </motion.div>
          ) : (
            <motion.div
              key="message"
              initial={{ rotate: 90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: -90, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <MessageCircle className="h-5 w-5 sm:h-6 sm:w-6" />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Пульсирующий эффект */}
        {!isOpen && (
          <motion.div
            className="absolute inset-0 rounded-full bg-white/30"
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.5, 0, 0.5],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        )}
      </motion.button>
    </div>
  )
}

