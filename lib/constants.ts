export const COMPANY_INFO = {
  name: "СитиСаунд",
  fullName: "ООО «Сити-Саунд»",
  phone: "+7 (930) 274-88-88",
  phoneSecondary: "+7 (831) 247-90-60",
  email: "zakaz@citysound.ru",
  emailOffice: "office@citysound.ru",
  address: "603135, г. Нижний Новгород, ул. Снежная, 44",
  workingHours: "Пн-Пт: с 10:00 до 18:00",
  description: "Профессиональный прокат концертного оборудования в Нижнем Новгороде",
} as const

export const SOCIAL_LINKS = {
  vk: "https://vk.com/citysound",
  // Можно добавить другие социальные сети
} as const

export const EQUIPMENT_CATEGORIES = [
  {
    id: "sound",
    name: "Звук",
    href: "/equipment/sound",
    icon: "Volume2",
    description: "Профессиональные системы звукоусиления",
  },
  {
    id: "light",
    name: "Свет",
    href: "/equipment/light",
    icon: "Lightbulb",
    description: "Современные системы освещения",
  },
  {
    id: "led-screens",
    name: "Светодиодные экраны",
    href: "/equipment/led-screens",
    icon: "Video",
    description: "LED-экраны и видеостены",
  },
  {
    id: "scenes-podiums",
    name: "Сцены, подиумы",
    href: "/equipment/scenes-podiums",
    icon: "Mic",
    description: "Мобильные сценические конструкции",
  },
] as const


