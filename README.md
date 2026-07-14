# Ленинградский вокзал — иммерсивный лендинг

Финальная версия промо-сайта реконструированного Ленинградского вокзала.
Готова к локальному запуску и деплою на **Netlify**.

## Стек

- Next.js 15, React 19, TypeScript
- Tailwind CSS 4
- GSAP + ScrollTrigger, Lenis
- Three.js + React Three Fiber
- Framer Motion

## Быстрый старт (локально)

```bash
cd leningradsky-station
npm install
npm run dev
```

Открыть [http://localhost:3000](http://localhost:3000)

Сборка продакшена:

```bash
npm run build
npm start
```

Требования: **Node.js 18.18+** (рекомендуется 20 или 22).

## Секции лендинга

Hero → Реконструкция → Транспорт → Этажи → Сервисы → Ритейл → История → FAQ → Контакты

## Структура

```
leningradsky-station/
├── public/assets/
│   ├── fonts/              # Moscow Sans
│   └── history/            # фото таймлайна + sapsan-train.png
├── src/
│   ├── app/                # layout, page, globals.css
│   ├── components/         # секции лендинга
│   ├── lib/                # данные, motion, three.js
│   └── providers/
├── netlify.toml            # конфиг Netlify
├── scripts/dev.sh
└── package.json
```

---

## Деплой на Netlify

### Вариант A — через Git (рекомендуется)

1. Запушьте репозиторий на GitHub / GitLab / Bitbucket.
2. В [Netlify](https://app.netlify.com) → **Add new site** → **Import an existing project**.
3. Подключите репозиторий.
4. Настройки сборки подтянутся из `netlify.toml`:
   - **Build command:** `npm run build`
   - **Publish directory:** `.next`
   - **Plugin:** `@netlify/plugin-nextjs` (Next.js Runtime)
   - **Node version:** `22`
5. Нажмите **Deploy site**.

После первого деплоя сайт получит URL вида `https://<name>.netlify.app`.
Домен можно сменить в **Domain management**.

### Вариант B — через Netlify CLI

```bash
npm install -g netlify-cli
cd leningradsky-station
npm install
netlify login
netlify init        # один раз: привязка к сайту / создание нового
netlify deploy --build --prod
```

### Важно

- Плагин `@netlify/plugin-nextjs` ставится Netlify автоматически во время билда — его **не нужно** добавлять в `package.json`.
- Переменные окружения для этого проекта не обязательны (всё статично в репозитории).
- Если билд падает на peer dependencies, в `netlify.toml` уже задан `NPM_FLAGS = "--legacy-peer-deps"`.
- После крупных изменений в `public/assets` сделайте hard refresh или сбросьте CDN-кэш в Netlify.

### Проверка после деплоя

- [ ] Главная открывается без ошибок в консоли
- [ ] Скролл Hero / Lenis работает
- [ ] Блок «Этажи» — hover по иконкам зон
- [ ] Блок «История» — поезд едет по таймлайну
- [ ] Картинки истории и шрифты грузятся с `/assets/...`

## Скрипты

| Команда            | Назначение              |
|--------------------|-------------------------|
| `npm run dev`      | локальная разработка    |
| `npm run build`    | продакшен-сборка        |
| `npm start`        | локальный прод-сервер   |
| `npm run lint`     | ESLint                   |
| `npm run dev:cursor` | dev через Cursor helper |
