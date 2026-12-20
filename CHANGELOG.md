# Decision log — Character Catalog (Task 2)

## 2026-12-18 — Архитектурные решения по роутингу

- **Did:** Зафиксированы выбор роутера, режима, URL-схемы и стратегии E2E до начала реализации.
- **Options considered:**
  - Роутер: React Router vs TanStack Router.
  - Режим React Router: declarative vs data.
  - URL-схема: деталь через query (`?details=1`) vs вложенный path-маршрут (`/characters/:id`) с query для состояния списка.
  - E2E: inline-спеки vs Page Object; реальный API vs мокирование сети через `page.route`.
- **Decision & justification:**
  - Выбран **React Router**, потому что это канонический вариант в курсе, больше документации и примеров, и он хорошо вписывается в связку для следующих тасков (React Router → Redux Toolkit → RTK Query). TanStack Router даёт более строгую типизацию search params, но выше порог входа и риск ошибок в рамках этого задания.
  - Выбран **declarative-режим** (`BrowserRouter` + `Routes`/`Route` + `Outlet`), потому что фокус задания — роутинг и URL-состояние, а не loaders/actions. Declarative проще понимать и тестировать через `MemoryRouter`, а загрузка данных остаётся в `useEffect` + `AbortController`.
  - Выбрана URL-схема `/characters?page=1&search=rick` для списка и `/characters/:id?page=1&search=rick` для детали. Path-параметр идентифицирует ресурс (персонажа), query-параметры хранят состояние списка (пагинация, поиск). `?page=1` присутствует всегда по FAQ; index-маршрут редиректит на `/characters?page=1` с `replace`.
  - Выбран **Playwright E2E** с inline-спеками и мокированием через `page.route` для сценариев: пагинация, открытие/закрытие детали, поиск, 404. Моки дают детерминированность и независимость от внешнего API; role-based локаторы и web-first assertions делают тесты устойчивыми.
- **Concepts explained:** клиентский роутинг vs серверный, History API (`pushState`/`replaceState`/`popstate`), SPA fallback на `index.html`, URL как единственный источник истины, вложенные маршруты и `Outlet`, `useSearchParams` vs `useParams`, авто-ожидания Playwright и `page.route`.
- **TODO:** Установить React Router, создать layout и маршруты, реализовать список с URL-синхронизацией, master-detail, unit-тесты, E2E, деплой с SPA fallback.

## 2026-12-18 — API-слой и типы персонажей

- **Did:** Добавлены `src/api/types.ts` (`Character`, `Info`, `CharactersResponse`, union-типы статуса и пола) и `src/api/characters.ts` (`fetchCharacters`, `fetchCharacterById`, класс `ApiError`). Использованы `URLSearchParams`, обработка 404 как пустого результата для списка, проверка `response.ok`, передача `AbortSignal`.
- **Options considered:** N/A (реализация уже зафиксированной архитектуры; структура запросов и ответов определяется Rick & Morty API).
- **Decision & justification:** N/A.
- **Concepts explained:** строгая типизация ответов API без `any`, `URLSearchParams` для безопасного query, зачем нужен свой `ApiError` со `status`, почему 404 при поиске — это пустой список, а не ошибка, и как `AbortSignal` защищает от устаревших запросов.
- **TODO:** Роутер, shared layout, About, 404.

## 2026-12-18 — Роутер, shared layout, About и 404

- **Did:** Настроен declarative React Router (`BrowserRouter`, `Routes`, `Route`), добавлен `Layout` с `NavLink` и `Outlet`, index-редирект `/` → `/characters?page=1` с `replace`, страницы `AboutPage`, `NotFoundPage` (`*`) и заглушка `CharactersPage`. Обновлены unit smoke-тест и e2e smoke-тест.
- **Options considered:** N/A (реализация выбранного ранее declarative-режима и URL-схемы).
- **Decision & justification:** N/A.
- **Concepts explained:** разница `BrowserRouter` и `MemoryRouter` для тестов, роль `Outlet` во вложенных маршрутах, `Navigate replace` для редиректа без записи в историю, как `NavLink` определяет активное состояние, `path="*"` как catch-all для 404.
- **TODO:** Список с URL-синхронизацией (`page`, `search`), master-detail через `Outlet`, unit- и E2E-тесты, деплой с SPA fallback.

## 2026-12-18 — Список с URL-синхронизацией и поиском

- **Did:** Добавлены `useCharacters` (загрузка списка с `AbortController` и состояниями loading/error), `SearchBar` (контролируемый ввод + сабмит), `Pagination` (Prev/Next + «Page X of Y»), `CharacterCard` и полноценная `CharactersPage`. Страница читает `page` и `search` из `useSearchParams`, нормализует невалидный/отсутствующий `page` через `replace` на `?page=1`, сбрасывает `page=1` при смене поиска.
- **Options considered:** N/A (реализация зафиксированной URL-схемы и declarative-режима).
- **Decision & justification:** N/A.
- **Concepts explained:** URL как единственный источник истины, `useSearchParams` (чтение/запись query), `replace` vs push в истории, `AbortController` в `useEffect` против гонки запросов, `key` для переинициализации локального стейта при внешнем изменении URL.
- **TODO:** Master-detail через `Outlet` (`CharacterDetail`, вложенный маршрут `:id`), unit- и E2E-тесты, деплой с SPA fallback.

## 2026-12-19 — Master-detail через вложенный маршрут и Outlet

- **Did:** Добавлены `useCharacter` (загрузка персонажа с `AbortController`), `CharacterDetail` (loading/error/данные, кнопка Close, сохранение query при закрытии), вложенный маршрут `/characters/:id` внутри `/characters`, `<Outlet />` в `CharactersPage`. `CharacterCard` превращена в `Link` с `to={{ pathname, search }}` для сохранения `page` и `search` при открытии детали. Добавлены стили детали.
- **Options considered:** N/A (реализация выбранной URL-схемы с path-параметром и вложенным маршрутом).
- **Decision & justification:** N/A.
- **Concepts explained:** вложенные маршруты и роль `Outlet` в master-detail; `useParams` для path-параметра; передача `search` в `Link`/`navigate` для сохранения состояния списка; `AbortController` в `useCharacter` против гонки запросов; защита от невалидного `:id` без `as`/`any`.
- **TODO:** Unit-тесты (routing, пагинация, поиск, деталь, 404) с `MemoryRouter` и моками `fetch`; E2E Playwright (`page.route` + сценарии); деплой с SPA fallback; обновление smoke-тестов.

## 2026-12-19 — Стратегия тестирования

- **Did:** Зафиксировано разделение unit/RTL и E2E-тестов до их написания; для тестируемости маршрутов вынесен `AppRoutes` из `App`.
- **Options considered:** что покрывать unit/RTL, что E2E; как мокать сеть (Vitest mocks vs MSW; `page.route` vs реальный API).
- **Decision & justification:** Unit/RTL — рендер маршрутов через `MemoryRouter` с `initialEntries`, моки `fetch` через `vi.stubGlobal`; покрываем API-слой, хуки, список, пагинацию, сброс `page` при поиске, нормализацию невалидного `page`, открытие/закрытие детали, 404, About. E2E Playwright — против собранного приложения (`pnpm build && pnpm preview`), моки `page.route` с фикстурами; сценарии: пагинация, master-detail open/close, поиск, 404. Разделение: unit — быстрые точные проверки логики и компонентов; E2E — сквозные пользовательские сценарии в реальном браузере.
- **Concepts explained:** разница unit/integration/E2E, `MemoryRouter`, `vi.stubGlobal`, `page.route`, web-first assertions, зачем выносить `AppRoutes` для тестов.
- **TODO:** Написать unit-тесты (API, хуки, компоненты/роутинг), затем E2E-спеки, деплой с SPA fallback.

## 2026-12-20 — Мобильный оверлей для панели детали

- **Did:** На ширине <900px `CharacterDetail` рендерится как фиксированная боковая панель поверх списка с затемнённым фоном; добавлено закрытие по `Escape`; прокрутка страницы блокируется через CSS `:has`. `scrollIntoView` убран.
- **Options considered:** оставить деталь в потоке под списком vs фиксированный оверлей/боковая панель на мобильных.
- **Decision & justification:** Выбран оверлей на мобильных, потому что при потоковой раскладке деталь оказывалась далеко внизу и пользователь её не замечал. На десктопе оставляем двухколоночный grid с sticky-панелью.
- **Concepts explained:** media queries, `position: fixed`, `:has()`, доступность (декоративный фон скрыт `aria-hidden`), обработка `Escape`.
- **TODO:** unit-тесты, E2E Playwright, деплой с SPA fallback.

## 2026-12-20 — Завершены unit-тесты

- **Did:** Написаны тесты для API-слоя, хуков, компонентов и маршрутов; достигнуто покрытие Statements 94.11%, Branches 84.09%, Functions 100%, Lines 95.54%.
- **Options considered:** N/A (реализация зафиксированной стратегии).
- **Decision & justification:** N/A.
- **Concepts explained:** `MemoryRouter` + `initialEntries`, `vi.stubGlobal('fetch')`, `renderHook`, `waitFor`, `fireEvent`, нормализация URL, проверка `aria-current` и навигации по `Escape`.
- **TODO:** E2E Playwright, деплой с SPA fallback, PR.

## 2026-12-20 — E2E-тесты Playwright

- **Did:** Добавлены E2E-спеки `e2e/catalog.spec.ts` и фикстуры `e2e/fixtures.ts`; сеть мокируется через `page.route` для детерминированных прогонов. Покрыты сценарии: пагинация с URL, master-detail open/close с сохранением query, поиск со сбросом `page=1`, 404, редирект `/` → `/characters?page=1`.
- **Options considered:** N/A (реализация зафиксированной стратегии E2E).
- **Decision & justification:** N/A.
- **Concepts explained:** `page.route` + `route.fulfill`, role-based локаторы, web-first assertions (`toHaveURL`), `goBack` для проверки History API, изоляция тестов через моки сети.
- **TODO:** Деплой на Vercel с SPA fallback, PR.

## 2026-12-21 — Уточнение метрик покрытия

- **Did:** После финальных UI- и pagination-изменений пересчитаны метрики покрытия: Statements 92.02%, Branches 83.00%, Functions 96.49%, Lines 93.52%. Обновлены числа в описании PR. Старая запись о покрытии оставлена без изменений как историческая (append-only).
- **Options considered:** N/A.
- **Decision & justification:** N/A.
- **Concepts explained:** Почему покрытие меняется при добавлении нового кода и тестов; почему важно синхронизировать цифры в PR-описании, README/CHANGELOG и фактическим выводом `pnpm coverage`.
- **TODO:** Финальная проверка CI и ревью.
