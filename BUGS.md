# Bug Report — Компетенция 5 (Debugging, testing, надёжность)

Для каждого бага: шаги воспроизведения, предполагаемая причина (root cause), фикс и regression-тест.

## BUG-1: Двойная отправка комментария
Шаги: открыть заявку → ввести текст → быстро нажать Enter/«Отправить» дважды.
Ожидаемо: 1 комментарий. Фактически: 2 одинаковых.
Root cause: отсутствует guard на время запроса; сервер не идемпотентен.
Фикс: sending-ref блокирует повтор на клиенте; сервер возвращает существующий комментарий при дубле (author+text+10s).
Regression: tests/e2e/regressions.spec.ts «BUG-1», tests/integration/requests.test.ts «comment dedup».

## BUG-2: Устаревший ответ поиска перезаписывает новый
Шаги: быстро ввести «фут», затем «шах»; первый ответ приходит позже второго.
Ожидаемо: результаты по «шах». Фактически: по «фут».
Root cause: гонка асинхронных запросов без sequence/abort guard.
Фикс: createSearchController (монотонный seq + AbortController); устаревший ответ игнорируется.
Regression: tests/unit/searchRace.test.ts, tests/e2e/regressions.spec.ts «BUG-2».

## BUG-3: Приватный route доступен после logout / инвалидации сессии
Шаги: войти → /requests → logout (или очистить cookie) → Back / прямой переход.
Ожидаемо: редирект /login. Фактически: кэш payload показывает данные.
Root cause: middleware доверял клиентскому state и кэшу Nuxt; не было реакции на 401.
Фикс: logout вызывает clearNuxtData(); любой 401 от API очищает сессию и редиректит на /login.
Regression: tests/e2e/regressions.spec.ts «BUG-3 logout back», «BUG-3 401 redirect».

## BUG-4: Рассинхрон состояния после refresh (perPage)
Шаги: выбрать «показывать по 12» → F5.
Ожидаемо: селектор 12 и 12 карточек. Фактически: селектор 12, карточек 6.
Root cause: Pinia-состояние гидратировалось из SSR (default 6), localStorage читался слишком поздно/не читался.
Фикс: store инициализируется из localStorage; app.vue в onMounted вызывает loadFromStorage() до/после гидрации; watch limit → refetch.
Regression: tests/unit/prefs.test.ts, tests/e2e/regressions.spec.ts «BUG-4».

## BUG-5: Не обработаны API 500 / 401 / 409
Шаги: сервер отдаёт 500 / 401 / 409.
Ожидаемо: 500 → retry-UI; 401 → login; 409 → сообщение + rollback.
Root cause: отсутствие централизованной обработки кодов ошибок.
Фикс: useRequestList маппит коды (401→logout+redirect, 500→error+retry); rollback через refresh при 409.
Regression: tests/e2e/regressions.spec.ts «BUG-5 500», «BUG-5 409», «BUG-3 401».

## BUG-6: Краш клиентской гидрации (мертвая страница в E2E)
Шаги: открыть любую страницу в headless-браузере; форма отправляется нативным GET (/login?), Vue не оживает.
Ожидаемо: рабочая SPA. Фактически: гидрация не завершается.
Root cause: app.vue вызывал удалённый метод loadFromStorage() в onMounted → исключение на клиенте → Vue крашился.
Фикс: стор снова экспортирует loadFromStorage; app.vue очищен; добавлен маркер data-hydrated, тесты ждут его.
Regression: все E2E проходят гидрацию (helpers.gotoHydrated).
