# YungFly

YungFly — веб-платформа туристического агентства: каталог направлений и туров, отели, бронирование с онлайн-ваучерами (PDF + QR-код), рассрочка, отзывы и live-уведомления в реальном времени.

## Возможности

- Каталог направлений и туров с фильтрацией, ценами и рейтингами
- Карточки отелей с привязкой к направлению (звёзды, удалённость от пляжа, удобства)
- Бронирование тура: форма бронирования, расчёт рассрочки (`InstallmentCalculator`)
- Автоматическая генерация PDF-ваучера с QR-кодом на бронирование (`pdfkit` + `qrcode`)
- Регистрация и авторизация пользователей по JWT, личный кабинет с историей бронирований
- Отзывы путешественников
- Live-уведомления через WebSocket (Socket.IO): новые бронирования и отзывы появляются в интерфейсе без перезагрузки страницы
- Сравнение туров (`TourCompare`), избранное (`favorites`), интерактивная карта направлений (`PriceMap`, D3-geo)

## Технологический стек

**Frontend** (`app/client/frontend`)
- Nuxt 3 / Vue 3 (режим SPA, `ssr: false`)
- Pinia — стейт-менеджмент (auth, favorites, compare)
- Tailwind CSS
- Three.js — 3D-сцена на главной (`Hero3D`)
- D3-geo / topojson — карта направлений
- Socket.IO-client — live-события
- Vitest — юнит-тесты (stores, демо-режим, утилиты)

**Backend** (`app/server/backend`)
- NestJS (REST API + WebSocket-шлюз)
- PostgreSQL (`pg`), схема и сиды — SQL-файлы
- Passport + JWT — аутентификация
- bcryptjs — хеширование паролей
- pdfkit + qrcode — генерация PDF-ваучеров с QR-кодом
- Jest — тесты

**Инфраструктура**
- Docker / docker-compose (postgres, backend, frontend, nginx)
- nginx — реверс-прокси: раздаёт статическую сборку фронтенда, проксирует `/api`, `/socket.io` и `/vouchers` на backend

## Структура проекта

```
yungfly/
├── app/
│   ├── client/frontend/     # Nuxt 3 приложение
│   │   ├── components/      # UI-компоненты и страницы (components/pages)
│   │   ├── composables/     # useApi, useAuth, useFavorites, useCompare, useLiveEvents
│   │   ├── stores/          # Pinia-хранилища (auth, favorites, compare)
│   │   ├── data/            # моковые данные (destinations, hotels, reviews)
│   │   └── pages/           # роуты Nuxt
│   └── server/backend/      # NestJS API
│       └── src/
│           ├── auth/        # регистрация, логин, JWT-стратегия
│           ├── tours/       # туры
│           ├── hotels/      # отели
│           ├── bookings/    # бронирования + генерация ваучеров (voucher.service.ts)
│           ├── reviews/     # отзывы
│           ├── events/      # WebSocket-шлюз (Socket.IO)
│           └── database/    # schema.sql, seed.sql, подключение к БД
├── infra/nginx/nginx.conf   # конфигурация реверс-прокси
└── docker-compose.yml
```

## Быстрый старт через Docker

Поднять весь стек (PostgreSQL + backend + frontend + nginx):

```bash
docker compose up --build
```

После сборки приложение будет доступно на **http://localhost:8088** (через nginx). Порт можно изменить в `docker-compose.yml`.

## Запуск в режиме разработки (без Docker)

### 1. База данных

PostgreSQL + схема и сиды:

```bash
psql "$DATABASE_URL" -f app/server/backend/src/database/schema.sql
psql "$DATABASE_URL" -f app/server/backend/src/database/seed.sql
```

### 2. Backend

```bash
cd app/server/backend
cp .env.example .env   # заполнить переменные (см. ниже)
npm install
npm run start:dev
```

API поднимется на `http://localhost:4000` (префикс `/api`), health-check доступен на `/api/health`.

### 3. Frontend

```bash
cd app/client/frontend
cp .env.example .env
npm install
npm run dev
```

Nuxt dev-сервер запустится на `http://localhost:3000` и проксирует `/api` и `/socket.io` на backend (см. `nitro.devProxy` в `nuxt.config.ts`).

## Переменные окружения

**backend** (`app/server/backend/.env`)

| Переменная | Описание | По умолчанию |
|---|---|---|
| `PORT` | Порт API | `4000` |
| `DATABASE_URL` | Строка подключения к PostgreSQL | `postgres://yungfly:yungfly@localhost:5432/yungfly` |
| `PGSSL` | Использовать SSL для подключения к БД | `false` |
| `JWT_SECRET` | Секрет для подписи JWT | `change-me` |
| `FRONTEND_URL` | URL фронтенда (для CORS) | `http://localhost:3000` |
| `PUBLIC_BASE_URL` | Публичный базовый URL API (для ссылок на ваучеры) | `http://localhost:4000` |

**frontend** (`app/client/frontend/.env`)

| Переменная | Описание | По умолчанию |
|---|---|---|
| `NUXT_PUBLIC_API_BASE` | Базовый путь до REST API | `/api` |
| `NUXT_PUBLIC_SOCKET_BASE` | Базовый адрес для Socket.IO | `/` |

## API (основные эндпоинты)

Все маршруты доступны под префиксом `/api`.

| Метод | Путь | Описание | Авторизация |
|---|---|---|---|
| `POST` | `/auth/register` | Регистрация пользователя | — |
| `POST` | `/auth/login` | Вход, выдача JWT | — |
| `GET` | `/tours` | Список туров | — |
| `GET` | `/tours/:tourId` | Тур по id | — |
| `GET` | `/hotels?destination=` | Отели, опционально по направлению | — |
| `GET` | `/reviews` | Список отзывов | — |
| `POST` | `/reviews` | Добавить отзыв (рассылает событие `review:created`) | — |
| `GET` | `/bookings` | Мои бронирования | JWT (обязательно) |
| `POST` | `/bookings` | Создать бронирование (генерирует PDF-ваучер) | JWT (опционально) |
| `GET` | `/bookings/:id` | Бронирование по id | JWT (опционально) |
| `GET` | `/health` | Проверка живости сервиса | — |
| `GET` | `/vouchers/:id.pdf` | Сгенерированный PDF-ваучер | — |

WebSocket-события (Socket.IO, `/socket.io`): `booking:created`, `review:created` — используются фронтендом для live-обновления интерфейса без перезагрузки.

## Тестирование

```bash
# backend
cd app/server/backend
npm run test

# frontend
cd app/client/frontend
npm run test
```

## Сборка для продакшена

```bash
# backend
cd app/server/backend
npm run build && npm run start

# frontend
cd app/client/frontend
npm run build   # сборка в .output/public, её раздаёт nginx
```
