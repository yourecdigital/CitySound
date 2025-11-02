// API утилиты для отправки форм
// Пример интеграции с различными сервисами

export interface ContactFormData {
  name: string
  surname: string
  phone: string
  email: string
  company?: string
  message?: string
}

export interface CallbackFormData {
  name: string
  phone: string
}

// Отправка через Email API (например, EmailJS, SendGrid, Resend)
export async function sendContactForm(data: ContactFormData) {
  // Пример с EmailJS
  /*
  const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID
  const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID
  const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY

  return emailjs.send(serviceId, templateId, {
    from_name: `${data.name} ${data.surname}`,
    from_email: data.email,
    phone: data.phone,
    company: data.company || 'Не указано',
    message: data.message || 'Нет сообщения',
  }, publicKey)
  */

  // Пример с Telegram Bot API
  /*
  const botToken = process.env.TELEGRAM_BOT_TOKEN
  const chatId = process.env.TELEGRAM_CHAT_ID
  
  const message = `
  Новая заявка с сайта:
  Имя: ${data.name} ${data.surname}
  Телефон: ${data.phone}
  Email: ${data.email}
  Компания: ${data.company || 'Не указано'}
  Сообщение: ${data.message || 'Нет сообщения'}
  `
  
  return fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      chat_id: chatId,
      text: message,
    }),
  })
  */

  // Пример с собственным API endpoint
  /*
  return fetch('/api/contact', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  })
  */

  // Для разработки - имитация отправки
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log('Form submitted:', data)
      resolve({ success: true })
    }, 1000)
  })
}

export async function sendCallbackForm(data: CallbackFormData) {
  // Аналогично sendContactForm
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log('Callback requested:', data)
      resolve({ success: true })
    }, 1000)
  })
}


