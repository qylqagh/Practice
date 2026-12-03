# ARCHITECTURE — WorkFlow

## 1. Аудит: найденные проблемы (до рефакторинга)
1. Бизнес-правила (переходы статусов, права ролей, анти-дубль) жили внутри API-хендлеров и дублировались между endpoints → изменение правила требовало правок в нескольких файлах.
2. Доменный код UI был размазан по app/composables, app/stores, app/components без границ доменов → скрытые зависимости через авто-импорты.
3. Data access (Prisma-вызовы) был перемешан с orchestration в хендлерах → нельзя тестировать правила отдельно от HTTP.
4. Домен notifications отсутствовал: события (смена статуса, комментарии) не были выделены в отдельную ответственность.
5. Относительные импорты shared из глубины папок (../../..) ломались при переносах → скрытая связность путей.
6. Не было документа с правилами зависимостей → новые фичи добавляли связи ad hoc.

## 2. Слои и правила зависимостей
```mermaid
flowchart TD
  UI[app/pages + app/components + app/features/*/components] --> ORCH[app/features/*/composables + app/stores]
  ORCH --> API[server/api (тонкие хендлеры: zod + вызов сервиса)]
  API --> SVC[server/services (бизнес-правила + orchestration)]
  SVC --> DAL[server/utils/prisma (data access)]
  SVC --> SHARED[shared/utils + shared/types (чистый TS)]
  ORCH --> SHARED
  UI --> SHARED
  SVC --> AUTH[server/utils/auth (сессии/права)]
```
Правила:
- UI не импортирует server/* и не содержит бизнес-правил переходов/ролей (только отображение и вызов composables).
- Composables (orchestration) не содержат Prisma и не знают HTTP-кодов; ходят в API через $fetch/useFetch.
- server/api не содержит бизнес-логики: валидация входа (Zod) + делегирование сервису.
- server/services — единственное место бизнес-правил переходов/ролей/дублей (используют shared/utils/rules и statuses).
- shared/* — чистый TypeScript без импортов Vue/Nitro/Prisma (проверяется грепом в CI-скрипте и ревью).
-.Cross-feature: только auth (сессия) и shared; остальные связи между features запрещены (явные импорты, не авто-импорт).
- Авто-импорты Nuxt ограничены объявленными dirs в nuxt.config (список явный, не «всё подряд»).

## 3. Домены
- requests: список/детали/создание/патч/удаление, статусы, приоритеты, исполнитель (features/requests + services/requests.service).
- customers: дети клиента (features/customers + services/customers.service).
- users: админ-управление и список исполнителей (features/users + services/users.service).
- comments: комментарии с идемпотентностью (features/comments + services/comments.service).
- auth: сессии, login/logout/me, права (features/auth + services/auth.service + server/utils/auth).
- notifications: производная лента событий статусов/комментариев (features/notifications + services/notifications.service), без новой таблицы.

## 4. ADR-lite
### ADR-1: Выделен слой server/services, хендлеры стали тонкими
Контекст: правила дублировались в хендлерах, тесты мокали prisma на уровне HTTP.
Решение: бизнес-правила и orchestration — в services; api = zod + делегирование.
Компромиссы: +1 уровень косвенности и больше файлов; взамен — правила в одном месте, изоляция изменений API от UI, тестируемость сервисов без HTTP. Отклонено: оставить логику в хендлерах (быстрее сейчас, дороже при росте).
### ADR-2: Доменные папки app/features с явными кросс-импортами
Контекст: доменный UI-код лежал в общих папках, зависимости были скрыты авто-импортами.
Решение: features/<domain>/{components,composables,stores}; авто-импорты объявлены явным списком dirs; кросс-feature только через явный import (requests→auth).
Компромиссы: явные импорты многословнее «магии»; взамен — видимые границы и отсутствие случайных связей. Отклонено: barrels-реэкспорты (скрытая зависимость сохраняется).
### ADR-3: Не используем Nuxt Layers сейчас
Контекст: требование допускает layers для переиспользуемой/админской части.
Решение: один deployable app; переиспользование через shared/ и features; admin остаётся страницей /users с серверной проверкой роли.
Компромиссы: layers дали бы изоляцию админки и отдельную сборку, но добавили бы конфигурацию и дублирование зависимостей без реальной потребности (нет второго приложения-потребителя). Решение пересмотреть, если админку выделят в отдельный деплой.

## 5. Сохранение покрытия
После рефакторинга проходят: npm run lint, npm run typecheck, npm test (26 unit/integration), npm run test:e2e (14 E2E включая полный сценарий и regression). Интеграционные тесты мокают server/utils/prisma и server/utils/auth — сервисы используют те же модули, поэтому покрытие бизнес-правил сохранено без переписывания тестов.
