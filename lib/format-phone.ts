export function formatPhone(phone: string): string {
  // Удаляем все нецифровые символы
  const cleaned = phone.replace(/\D/g, "")
  
  // Форматируем российский номер
  if (cleaned.startsWith("8")) {
    return cleaned.replace(/(\d{1})(\d{3})(\d{3})(\d{2})(\d{2})/, "+7 ($2) $3-$4-$5")
  }
  
  if (cleaned.startsWith("7")) {
    return cleaned.replace(/(\d{1})(\d{3})(\d{3})(\d{2})(\d{2})/, "+$1 ($2) $3-$4-$5")
  }
  
  if (cleaned.length === 10) {
    return cleaned.replace(/(\d{3})(\d{3})(\d{2})(\d{2})/, "+7 ($1) $2-$3-$4")
  }
  
  return phone
}

export function normalizePhone(phone: string): string {
  const cleaned = phone.replace(/\D/g, "")
  
  if (cleaned.startsWith("8")) {
    return "7" + cleaned.slice(1)
  }
  
  if (cleaned.startsWith("7")) {
    return cleaned
  }
  
  if (cleaned.length === 10) {
    return "7" + cleaned
  }
  
  return cleaned
}


