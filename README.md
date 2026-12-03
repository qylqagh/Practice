# 🎯 WorkFlow — система записи детей на кружки

Full-stack приложение для подачи и обработки заявок на кружки: ролевая модель, прозрачные статусы, SLA, эскалации, вложения и адресные уведомления.

![CI](https://github.com/qylqagh/Practice/actions/workflows/ci.yml/badge.svg)
![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?logo=typescript&logoColor=white)
![Nuxt](https://img.shields.io/badge/Nuxt-00DC82?logo=nuxt.js&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-336791?logo=postgresql&logoColor=white)
![Release](https://img.shields.io/badge/release-v1.0.0-blue)

## Проблема

Родители записывают детей на кружки через звонки и бумажные заявления без прозрачности статуса. Операторы обрабатывают заявки вручную, руководители кружков не видят свою загрузку, а сроки реакции никак не контролируются.

## Решение

WorkFlow централизует процесс: родители подают заявку за минуту и видят каждый шаг; операторы обрабатывают и назначают исполнителей; руководители кружков работают со своими заявками; администраторы настраивают SLA и смотрят аналитику. Все права проверяются на сервере.

## Стек

**Frontend:** Nuxt 4, Vue 3, Pinia, Tailwind CSS, TypeScript
**Backend:** Nitro, Prisma ORM, PostgreSQL
**Тесты:** Vitest (unit/integration), Playwright (E2E)
**Инфраструктура:** Docker Compose, GitHub Actions CI
**SEO:** SSR-first, prerender, sitemap.xml, robots.txt, Open Graph

## Архитектура

```
app/            клиент: pages, components, composables, features/<домен>, stores
server/         Nitro: api (тонкие хендлеры), services (бизнес-правила), utils, middleware
shared/         чистый TypeScript: types, utils (правила, SLA, вложения, схемы Zod)
prisma/         схема, baseline-миграция, seed с демо-данными
tests/          unit / integration / e2e
docs/           ARCHITECTURE, TRADEOFFS, PERFORMANCE, BUGS, AI_USED, DEMO_SCENARIO
```

Правила зависимостей: UI → composables → API → services → prisma; shared не зависит от Vue/Nitro; кросс-feature связи только явными импортами. Подробности и диаграмма — в [docs/ARCHITECTURE.md](./docs/ARCHITECTURE.md), компромиссы — в [docs/TRADEOFFS.md](./docs/TRADEOFFS.md).

## Быстрый старт

```bash
git clone https://github.com/qylqagh/Practice.git && cd Practice
npm install
cp .env.example .env   # заполнить DATABASE_URL
npx prisma migrate deploy
npx prisma db seed
npm run dev            # http://localhost:3000
```

Или одной командой с PostgreSQL в контейнере:

```bash
docker-compose up --build
```

## Демо-аккаунты

Пароль = логин + `123` (например, `ivanov123`). Все данные вымышленные.

| Логин | Роль |
|---|---|
| `ivanov`, `petrova`, `sidorov` | клиенты |
| `operator` | оператор |
| `agent1`, `agent2` | руководители кружков |
| `agent3` | деактивированный сотрудник (вход запрещён) |
| `admin` | администратор (SLA, аналитика, пользователи) |

## Проверки

```bash
npm run lint && npm run typecheck && npm test && npm run test:e2e && npm run perf
```

44 unit/integration-теста и 17 E2E-сценариев (полный пользовательский путь, regression на каждый исправленный баг, SEO и hydration). Тот же набор выполняется в CI на каждом пуше.

## Performance

SSR-first HTML публичных страниц, prerender, lazy-изображения с явными размерами, route-level code-splitting, приватные маршруты с no-store. Замеры до/после и budget — в [docs/PERFORMANCE.md](./docs/PERFORMANCE.md).

## Сложные места и как решались

- Hydration mismatch публичных страниц — явные импорты компонентов вместо авто-импорта из подпапок.
- Гонка устаревших ответов поиска — sequence + AbortController.
- Enum-миграции PostgreSQL — аддитивные значения + baseline-миграция вместо переписывания истории.
- Двойная отправка комментариев — серверная идемпотентность по автор+текст+окно 10 секунд.
История багов с root cause — в [docs/BUGS.md](./docs/BUGS.md).

## AI-ассистирование

Разработка велась с AI-ассистентом: генерация boilerplate, черновиков документации и формулировок тестов. Все архитектурные решения, бизнес-правила и финальный код приняты и проверены автором; разделение ответственности — в [docs/AI_USED.md](./docs/AI_USED.md).

## Документация и демо

- [docs/ARCHITECTURE.md](./docs/ARCHITECTURE.md) — слои, домены, ADR
- [docs/TRADEOFFS.md](./docs/TRADEOFFS.md) — 10 компромиссов с обоснованием
- [docs/PERFORMANCE.md](./docs/PERFORMANCE.md) — метрики и budget
- [docs/DEMO_SCENARIO.md](./docs/DEMO_SCENARIO.md) — сценарий live-демо на 5 минут
- Витрина проекта: https://qylqagh.github.io/Practice/

## Лицензия

MIT
