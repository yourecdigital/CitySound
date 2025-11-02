"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { useToast } from "@/hooks/use-toast"
import { validateEmail, validatePhone, validateRequired } from "@/lib/validations"
import { sendContactForm, sendCallbackForm, type ContactFormData, type CallbackFormData } from "@/lib/api"

interface ContactFormProps {
  isCallback?: boolean
}

export function ContactForm({ isCallback = false }: ContactFormProps) {
  const [loading, setLoading] = useState(false)
  const { toast } = useToast()

  const [errors, setErrors] = useState<Record<string, string>>({})

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setErrors({})

    const formData = new FormData(e.currentTarget)
    const data = Object.fromEntries(formData)

    // Валидация
    const newErrors: Record<string, string> = {}

    if (isCallback) {
      if (!validateRequired(data.name as string)) {
        newErrors.name = "Имя обязательно для заполнения"
      }
      if (!validatePhone(data.phone as string)) {
        newErrors.phone = "Введите корректный номер телефона"
      }
    } else {
      if (!validateRequired(data.name as string)) {
        newErrors.name = "Имя обязательно для заполнения"
      }
      if (!validateRequired(data.surname as string)) {
        newErrors.surname = "Фамилия обязательна для заполнения"
      }
      if (!validatePhone(data.phone as string)) {
        newErrors.phone = "Введите корректный номер телефона"
      }
      if (!validateEmail(data.email as string)) {
        newErrors.email = "Введите корректный email адрес"
      }
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      toast({
        title: "Ошибка валидации",
        description: "Пожалуйста, исправьте ошибки в форме",
        variant: "destructive",
      })
      return
    }

    setLoading(true)

    try {
      if (isCallback) {
        await sendCallbackForm({
          name: data.name as string,
          phone: data.phone as string,
        })
      } else {
        await sendContactForm({
          name: data.name as string,
          surname: data.surname as string,
          phone: data.phone as string,
          email: data.email as string,
          company: data.company as string,
          message: data.message as string,
        })
      }

      toast({
        title: "Спасибо!",
        description: isCallback
          ? "Мы свяжемся с вами в ближайшее время"
          : "Ваша заявка успешно отправлена. Мы свяжемся с вами в ближайшее время.",
      })
      e.currentTarget.reset()
      setErrors({})
    } catch (error) {
      toast({
        title: "Ошибка",
        description: "Произошла ошибка при отправке формы. Пожалуйста, попробуйте позже или свяжитесь с нами напрямую.",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  if (isCallback) {
    return (
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <Label htmlFor="callback-name">Ваше имя *</Label>
          <Input
            id="callback-name"
            name="name"
            required
            className={`mt-2 ${errors.name ? "border-destructive" : ""}`}
            placeholder="Иван"
          />
          {errors.name && (
            <p className="text-sm text-destructive mt-1">{errors.name}</p>
          )}
        </div>
        <div>
          <Label htmlFor="callback-phone">Телефон *</Label>
          <Input
            id="callback-phone"
            name="phone"
            type="tel"
            required
            className={`mt-2 ${errors.phone ? "border-destructive" : ""}`}
            placeholder="+7 (999) 123-45-67"
          />
          {errors.phone && (
            <p className="text-sm text-destructive mt-1">{errors.phone}</p>
          )}
        </div>
        <Button type="submit" className="w-full" disabled={loading}>
          {loading ? "Отправка..." : "Заказать звонок"}
        </Button>
      </form>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label htmlFor="name">Имя *</Label>
          <Input
            id="name"
            name="name"
            required
            className={`mt-2 ${errors.name ? "border-destructive" : ""}`}
            placeholder="Иван"
          />
          {errors.name && (
            <p className="text-sm text-destructive mt-1">{errors.name}</p>
          )}
        </div>
        <div>
          <Label htmlFor="surname">Фамилия *</Label>
          <Input
            id="surname"
            name="surname"
            required
            className={`mt-2 ${errors.surname ? "border-destructive" : ""}`}
            placeholder="Иванов"
          />
          {errors.surname && (
            <p className="text-sm text-destructive mt-1">{errors.surname}</p>
          )}
        </div>
      </div>
      <div>
        <Label htmlFor="phone">Телефон *</Label>
        <Input
          id="phone"
          name="phone"
          type="tel"
          required
          className={`mt-2 ${errors.phone ? "border-destructive" : ""}`}
          placeholder="+7 (999) 123-45-67"
        />
        {errors.phone && (
          <p className="text-sm text-destructive mt-1">{errors.phone}</p>
        )}
      </div>
      <div>
        <Label htmlFor="email">Email *</Label>
        <Input
          id="email"
          name="email"
          type="email"
          required
          className={`mt-2 ${errors.email ? "border-destructive" : ""}`}
          placeholder="ivan@example.com"
        />
        {errors.email && (
          <p className="text-sm text-destructive mt-1">{errors.email}</p>
        )}
      </div>
      <div>
        <Label htmlFor="company">Название компании</Label>
        <Input
          id="company"
          name="company"
          className="mt-2"
          placeholder="Название компании"
        />
      </div>
      <div>
        <Label htmlFor="message">Сообщение</Label>
        <Textarea
          id="message"
          name="message"
          className="mt-2"
          rows={4}
          placeholder="Опишите вашу задачу..."
        />
      </div>
      <Button type="submit" className="w-full" disabled={loading}>
        {loading ? "Отправка..." : "Отправить заявку"}
      </Button>
      <p className="text-xs text-muted-foreground text-center">
        Отправляя форму, вы соглашаетесь с политикой конфиденциальности
      </p>
    </form>
  )
}

