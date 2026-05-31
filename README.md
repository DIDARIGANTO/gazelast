# DM group — Газель грузоперевозки Астана

Продающий SEO/GEO-оптимизированный сайт логистической компании DM group.
Next.js 14 (App Router) + Tailwind CSS.

## Запуск

```bash
npm install
npm run build
npm run start      # production, http://localhost:3000
# или для разработки:
npm run dev
```

## Что реализовано

**Структура:** первый экран с 3 CTA → преимущества со счётчиками →
карточки услуг → калькулятор стоимости (заявка в WhatsApp) → автопарк
из 8 машин → GEO-блоки + стилизованная карта Астаны → SEO-блок
популярных запросов → отзывы → FAQ-аккордеон → финальный CTA → футер.

**Конверсия:** плавающая кнопка WhatsApp, кнопки звонка и WhatsApp в
шапке/футере/секциях, калькулятор формирует готовое сообщение и
открывает чат WhatsApp.

**Техническое SEO:**
- Next.js + Tailwind, адаптив, lazy-анимации, ~103 KB First Load JS
- sitemap.xml и robots.txt (генерируются Next.js)
- OpenGraph + Twitter Card + кастомное OG-изображение
- meta title / description по ТЗ
- ровно один H1, корректная иерархия H2/H3
- Schema: LocalBusiness/MovingCompany, Service, FAQPage, BreadcrumbList
- aria-label для интерактивных элементов и карты
- geo-метатеги (регион, координаты Астаны)

## Перед публикацией заменить

В файле `lib/config.js` — телефон и номер WhatsApp (сейчас стоят
плейсхолдеры `+7 (700) 123-45-67`).
В `app/layout.js` и `app/sitemap.js` / `app/robots.js` — домен
`https://dmgroup.kz` на реальный.
