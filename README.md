# 4epuha Hub

[![Astro](https://img.shields.io/badge/Astro-5.x-FF5D01?logo=astro&logoColor=white)](https://astro.build)
[![GSAP](https://img.shields.io/badge/GSAP-3.x-88CE02?logo=greensock&logoColor=white)](https://gsap.com)
[![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Unity](https://img.shields.io/badge/Games-Unity-000000?logo=unity&logoColor=white)](https://unity.com)
[![Deploy on Vercel](https://img.shields.io/badge/Deploy-Vercel-000000?logo=vercel&logoColor=white)](https://vercel.com)

**Русский** · [English](./README.en.md)

Сайт-хаб независимой геймдев-студии **4epuha** с витриной игровых проектов.

Полностью статичный сайт на Astro с анимациями GSAP, переходами через Astro View Transitions и стилем glassmorphism в тёмной неоновой палитре. Рассчитан на бесплатный хостинг Vercel — никаких серверных функций, всё раздаётся через CDN.

## Проекты на витрине

| Игра | Жанр | Платформа | Команда |
|------|------|-----------|---------|
| **Roll of Ruin** | 3D survivor с видом сверху, D&D, средневековье | Windows | 4epuha inc (Максим Мунтян, Ярик Бортник) |
| **Swipe Survivor** | 2D survivor со свайп-механикой | Android | ahupe4 (Илья Глиба, Ваня Дондов) |

## Стек

- **[Astro 5](https://astro.build)** — статическая генерация, островная архитектура
- **[GSAP 3](https://gsap.com)** + ScrollTrigger — анимации
- **[Astro View Transitions](https://docs.astro.build/en/guides/view-transitions/)** (`<ClientRouter />`) — переходы между страницами без перезагрузки
- **TypeScript** — типизация компонентов и shared-скриптов
- **Google Fonts** — Russo One (заголовки) + Chakra Petch (текст)

## Что внутри

### Страницы

- `/` — главная: Hero, About, Games, Contact
- `/games/roll-of-ruin` — детальная страница игры
- `/games/swipe-survivor` — детальная страница игры

### Фичи

- **Glassmorphism UI** — тёмный фон, blur-орбы, полупрозрачные glass-карточки, неоновые акценты (фиолетовый / cyan / pink)
- **Splash-экран** при заходе на сайт — лого 4epuha с pulse-анимацией
- **View Transitions** — морфинг арт-блока карточки игры в hero страницы игры
- **GSAP-анимации**: hero intro, ScrollTrigger reveals, parallax-орбы (scroll + mouse), 3D-tilt карточек по курсору
- **Кастомный курсор-glow** на десктопе, touch-glow на мобильных
- **Гироскоп-тилт** карточек на мобильных (DeviceOrientation, с iOS permission)
- **Animated counter** в hero-статистике (count-up от 0)
- **Confetti + haptic** при клике на «Скачать» (`navigator.vibrate`)
- **Бургер-меню** на мобильных, кнопка «Наверх», sticky glass-навбар
- **Видео-превью** в карточках игр (autoplay + muted + loop)
- **a11y**: focus-visible, aria-labels, `prefers-reduced-motion`, минимум 16px текст

## Структура

```
src/
├── components/
│   ├── Navbar.astro           # Sticky glass-навбар + мобильное меню
│   ├── Hero.astro             # Главный экран со статистикой
│   ├── About.astro            # О студии
│   ├── Games.astro            # Карточки игр
│   ├── Contact.astro          # Контакты + соцсети
│   ├── ScrollTop.astro        # Кнопка «Наверх»
│   ├── SplashScreen.astro     # Заставка при заходе
│   ├── CursorGlow.astro       # Glow за курсором / на тапах
│   └── Confetti.astro         # Конфетти на data-confetti
├── data/
│   └── games.ts               # Данные игр (single source of truth)
├── layouts/
│   └── Layout.astro           # Базовый layout + ClientRouter
├── pages/
│   ├── index.astro            # Главная
│   └── games/[slug].astro     # Динамические страницы игр (SSG)
├── scripts/
│   └── animations.ts          # Общие GSAP-функции (reveals, parallax, tilt, counters)
└── styles/
    └── global.css             # Дизайн-токены, glass, btn, орбы

public/
├── favicon.svg
├── logo4epuha-white.png
├── roll-of-ruin-gameplay.mp4
└── swipe-survivor-gameplay.mp4
```

## Локальный запуск

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # → dist/
npm run preview  # предпросмотр продакшн-сборки
```

Требования: Node.js 18.17+ / 20.3+ / 22+.

## Деплой на Vercel

1. Запушить репозиторий на GitHub.
2. В Vercel: **New Project** → импортировать репо.
3. Astro определяется автоматически, никакого `vercel.json` не нужно.

Сайт целиком статический, в Vercel расходуется только bandwidth (никаких function invocations).

## Добавить новую игру

1. Открыть `src/data/games.ts`, добавить объект в массив `games`.
2. Если есть видео — положить в `public/`, прописать путь в поле `video` и `videoAspect` (`landscape` или `portrait`).
3. Готово — карточка появится на главной, страница `/games/<slug>` сгенерируется автоматически при следующем билде.

## Оптимизация видео

Геймплейные видео сжаты через ffmpeg. Команда:

```bash
ffmpeg -i input.mp4 \
  -c:v libx264 -crf 26 -preset slow \
  -vf "scale=-2:720" \
  -c:a aac -b:a 96k \
  -movflags +faststart \
  output.mp4
```

`+faststart` — метаданные в начало файла, видео начинает играть до полной загрузки.

## Контакты

- Email: **cenngecennge@gmail.com**
- GitHub: [Cennge](https://github.com/Cennge)

---

© 4epuha Studio
