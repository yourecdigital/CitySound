# СитиСаунд - Сайт проката концертного оборудования

Современный веб-сайт для компании СитиСаунд - проката концертного оборудования в Нижнем Новгороде.

## Технологии

- **Next.js 14** - React фреймворк с App Router
- **TypeScript** - типизация
- **Tailwind CSS** - стилизация
- **shadcn/ui** - компоненты UI
- **Framer Motion** - анимации
- **Lucide React** - иконки

## Структура проекта

```
├── app/                           # Next.js App Router страницы
│   ├── about/                    # О компании
│   ├── equipment/                # Оборудование
│   │   ├── sound/               # Звуковое оборудование
│   │   ├── light/               # Световое оборудование
│   │   ├── led-screens/         # LED-экраны
│   │   └── scenes-podiums/      # Сцены и подиумы
│   ├── services/                 # Услуги
│   ├── portfolio/                # Портфолио
│   ├── sale/                     # Распродажа
│   │   ├── ram-audio-dqx/       # Товар 1
│   │   ├── das-aero-38/         # Товар 2
│   │   └── bss-fds-366t/        # Товар 3
│   ├── reviews/                  # Отзывы
│   ├── contacts/                 # Контакты
│   ├── sitemap.xml/              # Sitemap route
│   ├── robots.txt/               # Robots route
│   ├── layout.tsx                # Главный layout
│   ├── page.tsx                  # Главная страница
│   ├── not-found.tsx             # 404 страница
│   ├── error.tsx                 # Страница ошибки
│   ├── loading.tsx               # Страница загрузки
│   └── globals.css               # Глобальные стили
├── components/                    # React компоненты
│   ├── ui/                      # shadcn/ui компоненты
│   ├── Header.tsx                # Шапка сайта
│   ├── Footer.tsx                 # Подвал сайта
│   ├── ContactForm.tsx            # Форма обратной связи
│   ├── Breadcrumbs.tsx           # Хлебные крошки
│   ├── BackToTopButton.tsx       # Кнопка "Наверх"
│   ├── EquipmentBrands.tsx       # Бренды оборудования
│   ├── PhoneLink.tsx             # Ссылка на телефон
│   ├── EmailLink.tsx             # Ссылка на email
│   ├── WhatsAppButton.tsx        # Кнопка WhatsApp
│   ├── SectionFadeIn.tsx         # Анимация появления
│   └── LazyImage.tsx             # Ленивая загрузка изображений
├── lib/                          # Утилиты
│   ├── utils.ts                  # Вспомогательные функции
│   ├── validations.ts            # Валидация форм
│   ├── format-phone.ts          # Форматирование телефонов
│   ├── constants.ts             # Константы
│   └── seo.ts                   # SEO утилиты
├── hooks/                        # React хуки
│   ├── use-toast.ts             # Toast уведомления
│   └── use-intersection-observer.ts # Intersection Observer
└── pages/                        # Сохраненные страницы старого сайта (mhtml)
```

## Установка и запуск

### 1. Установка зависимостей

```bash
npm install
```

### 2. Запуск в режиме разработки

```bash
npm run dev
```

Откройте [http://localhost:3000](http://localhost:3000) в браузере.

### 3. Сборка для продакшена

```bash
npm run build
npm start
```

## Особенности

- ✅ Современный дизайн с использованием shadcn/ui
- ✅ Полностью адаптивная верстка
- ✅ Плавные анимации с Framer Motion
- ✅ SEO-оптимизация (sitemap, robots, метатеги)
- ✅ Типобезопасность с TypeScript
- ✅ Быстрая загрузка благодаря Next.js
- ✅ 20 статических страниц
- ✅ Валидация форм с визуальной индикацией
- ✅ Модальные окна для форм
- ✅ Breadcrumbs навигация
- ✅ Кнопка WhatsApp для быстрой связи
- ✅ Toast уведомления
- ✅ Оптимизированная структура кода

## Компоненты

Все UI компоненты находятся в `components/ui/` и используют shadcn/ui паттерны:
- Button
- Card
- Input
- Textarea
- Navigation Menu
- И другие...

## Документация

- [DEPLOYMENT.md](./DEPLOYMENT.md) - Руководство по деплою
- [FEATURES.md](./FEATURES.md) - Список функций
- [CONTRIBUTING.md](./CONTRIBUTING.md) - Руководство по разработке
- [CHANGELOG.md](./CHANGELOG.md) - История изменений

## Контакты

- Телефон: +7 (930) 274-88-88
- Email: zakaz@citysound.ru
- Адрес: Нижний Новгород, ул. Снежная, 44

## Лицензия

© 2024 ООО «Сити-Саунд». Все права защищены.

