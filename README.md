# CleanSpace — лендинг клинингового сервиса

Production-ready одностраничный маркетинговый сайт и витрина услуг на React. Минималистичный светлый UI с glassmorphism, плавными анимациями (Framer Motion) и полным набором секций для SaaS/startup-подобного позиционирования.

## Технологии

- **React 19** + **Vite 8**
- **Tailwind CSS 4** (`@tailwindcss/vite`)
- **React Router 7**
- **Framer Motion**
- **Lucide React**
- **ESLint** + **Prettier**

## Требования

- Node.js **20+** (рекомендуется LTS)

## Установка

```bash
npm install
```

## Запуск в режиме разработки

```bash
npm run dev
```

Приложение откроется на `http://localhost:5173` (порт может отличаться — смотрите вывод терминала).

## Сборка для продакшена

```bash
npm run build
```

Статические файлы появятся в каталоге `dist/`.

Предпросмотр собранного проекта:

```bash
npm run preview
```

## Линтинг и форматирование

```bash
npm run lint
npm run format
```

## Структура проекта

```
src/
├── assets/          # Статические ассеты (изображения, иконки)
├── components/      # Переиспользуемые UI-компоненты (кнопки, тосты, форма, лоадер)
│   └── ui/          # Атомарные UI-примитивы
├── context/         # ToastContext + ToastProvider
├── data/            # Mock-данные: услуги, тарифы, отзывы, FAQ, галерея
├── hooks/           # Кастомные хуки (скролл, лоадер, блокировка body)
├── layout/          # Header, Footer, общий каркас страницы
├── pages/           Маршруты: главная, услуги, цены, контакты, 404
├── sections/        Секции лендинга (Hero, About, Services, …)
├── utils/           Утилиты: скролл, валидация, расчёт стоимости
├── App.jsx          Маршрутизация и стартовый лоадер
├── main.jsx         Точка входа
└── index.css        Tailwind и дизайн-токены
```

## Функциональность

- Роуты: главная, услуги, цены, контакты, страница 404
- Форма заявки с валидацией и toast-уведомлениями
- Калькулятор ориентировочной стоимости
- Плавный скролл к секциям и обработка hash-ссылок
- Мобильное меню, кнопка «наверх», стартовый loader
- FAQ-аккордеон, отзывы, тарифы, галерея «до/после»
- Базовые SEO-meta в `index.html` и смена заголовка на страницах

## CleanSpace Challenge (игра)

- Маршрут `/game` — интерактивная мини-игра «убери комнату»
- Секция на главной с призывом сыграть и получить скидку до 15%
- Лиды с игры отправляются через `/api/submit-lead` в Telegram и на email

### Настройка отправки лидов

Скопируйте `.env.example` в `.env.local` и заполните переменные в Vercel → Settings → Environment Variables.

**Telegram:** создайте бота через @BotFather, получите `TELEGRAM_BOT_TOKEN`, напишите боту с аккаунта @tat_spb_nsk, затем возьмите `chat_id` из `getUpdates`.

**Email:** для mail.ru укажите `SMTP_USER`, `SMTP_PASS` (пароль приложения) и `LEAD_EMAIL=tat.ngs@mail.ru`.

Локально API работает через `npx vercel dev` (не через `npm run dev`).

## Git и GitHub

Локально уже выполнены `git init`, первый коммит и ветка `main`.

### Опубликовать на GitHub

1. Установите [GitHub CLI](https://cli.github.com/) (если ещё нет) и войдите:

   ```bash
   gh auth login
   ```

   Выберите GitHub.com → HTTPS → авторизацию через браузер или токен.

2. В каталоге проекта создайте удалённый репозиторий и отправьте код одной командой (подставьте имя репозитория):

   ```bash
   gh repo create YOUR-REPO-NAME --public --source=. --remote=origin --push
   ```

   Либо создайте пустой репозиторий на [github.com/new](https://github.com/new), затем:

   ```bash
   git remote add origin https://github.com/YOUR_USER/YOUR_REPO.git
   git push -u origin main
   ```

При необходимости скрипт `scripts/push-to-github.ps1` создаёт репозиторий и пушит после успешной `gh auth`.

## Лицензия

Частный проект-шаблон. Используйте и изменяйте по своим задачам.
