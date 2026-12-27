# Decision log — Mini-shop (Task 3)

## 2026-12-25 — Архитектурные решения по состоянию

- **Did:** Зафиксированы выбор state-библиотеки, форма стора, разделение Context/store и стратегия E2E до начала реализации.
- **Options considered:**
  - State library: Redux Toolkit vs Zustand.
  - Store shape: массив элементов корзины vs нормализованный объект по id; где хранить products (в сторе или в query-слое).
  - Context vs store: что положить в Context (тема), что в store (корзина).
  - E2E: какие сценарии покрывать и как организовать спеки.
- **Decision & justification:**
  - Выбран **Zustand** как state-библиотека: минимальный boilerplate, простой `create` с `set`/`get`, нет обязательных actions/reducers, легко комбинируется с современным стеком. Для проектов своей студии и небольших/средних магазинов это даёт быструю разработку и лёгкую поддержку. Связка с Task 4: Zustand → TanStack Query (Path B/C), а TanStack Query — фактический стандарт для server state в новых React-проектах. Redux Toolkit тоже валиден (особенно в крупных корпоративных проектах, лучше DevTools, чаще в вакансиях), но для моих задач важнее скорость и простота.
  - **Store shape:** два слайса-подобных куска, `products` и `cart`. `products` (список товаров) — в стор для простоты задания, но **серверные данные** по факту лучше держать в query-слое (Task 4). `cart` — массив `{ productId, title, price, quantity }`. Массив, не нормализованный объект по id, потому что: корзина небольшая (десятки позиций), операции — добавление/удаление/изменение количества; поиск по id в массиве через `find` — O(n) при малом n, читается проще, и на защите легче объяснить. Нормализация по id имела бы смысл при тысячах позиций и частых точечных обновлениях — не наш случай.
  - **Context vs store:** тема (light/dark) — в **Context API**: меняется редко, потребителей много (шапка, любые компоненты с цветами), перерисовка всех потребителей при изменении темы — нормальная цена. **Корзина — в store** (Zustand): меняется часто (каждый клик «Add»), компонентам нужны разные срезы (счётчик в шапке, кнопка в карточке, flyout), нужна **selective subscription** — иначе любое изменение корзины перерисовывало бы все потребители Context. Store даёт точечную подписку через селекторы.
  - **E2E scope:** сценарии — добавление в корзину, изменение количества, сохранение корзины при навигации и reload, переключение темы. Inline-спеки + общие хелперы, `page.route` для мока FakeStore API (или локальный `products.json` — тогда без мока, но с детерминированными данными).
- **Concepts explained:** Context API и его ограничение (нет selective subscription — изменение value перерисовывает всех потребителей); store (Zustand / Redux) и selective subscription через селекторы; разница «тема vs корзина» по частоте изменений и характеру подписки; derived state (сумма корзины — через селектор, не хранить); иммутабельность в Zustand (`set` с новым объектом, нельзя мутировать состояние напрямую).
- **TODO:** Установить Zustand, скелет стора (`products`, `cart`), API-слой с Zod-валидацией, список товаров, корзина, Context темы, persistence, тесты, E2E, деплой.

## 2026-12-25 — Один стор или несколько (Zustand)

- **Did:** Зафиксирован выбор архитектуры сторов до реализации.
- **Options considered:**
  - Один стор `useShopStore` с селекторами по срезам (`s.cart`, `s.products`).
  - Два независимых стора: `useCartStore` и `useProductsStore`.
- **Decision & justification:**
  - Выбраны **два независимых стора** (`useCartStore`, `useProductsStore`). Причина: физическая независимость подписок — любое изменение корзины не затрагивает компоненты, читающие товары, и наоборот. Это самый прозрачный ответ на требование «partial updates / selective subscription» (Feature 3) и на вопрос ментора «как гарантируется, что добавление в корзину не перерисовывает список товаров». Один стор тоже валиден (с селекторами), но требует дисциплины — любой `useShopStore(s => s)` перерисует компонент на любое изменение.
  - **Persist:** для корзины используем middleware `persist` из Zustand — сохраняет в `localStorage` автоматически, умеет версионирование и миграции. Для products persist не нужен (серверные данные — они перезагрузятся из API). В Task 4, вероятно, переедем на TanStack Query для server state.
- **Concepts explained:** Zustand `create` и селекторы (подписка на срез, не на весь стор); `persist` middleware и `partialize` (сохранять только часть состояния); shallow-сравнение в `set` (Zustand делает поверхностное слияние, поэтому для вложенных массивов нужно возвращать новый массив); `replace: true` как второй аргумент `set` — заменяет весь стор, а не мержит.
- **TODO:** Установить Zustand, создать `cartStore.ts` и `productsStore.ts` со скелетом, API-слой с Zod, страница товаров, UI корзины, ThemeContext, тесты, E2E, деплой.

## 2026-12-25 — Цены в центах (точность вычислений)

- **Did:** Зафиксировано хранение цен в минимальных единицах (центах) в `CartItem` и при вычислении итогов.
- **Options considered:** хранить в долларах (`number` с дробной частью) vs хранить в центах (целое число).
- **Decision & justification:** Выбраны **центы**. Причина: `0.1 + 0.2 !== 0.3` в JS (IEEE 754 float), при суммировании по корзине копятся ошибки (`109.95 + 19.99 = 129.94000000000001`). Стор в центах, отображение через `formatPrice(cents) = (cents / 100).toFixed(2)`. В Task 2 ментор в ревью прямо спросил про «точность вычислений с дробными ценами» — это ответ.
- **Concepts explained:** почему float в JS неточен; как хранить деньги (integer cents или библиотека decimal); селектор `selectCartTotalCents` возвращает число, компонент форматирует.
- **TODO:** Аналогично `Product.price` — при получении из API конвертировать в центы (`Math.round(price * 100)`).

## 2026-12-26 — Где живёт loading/error при загрузке товаров

- **Did:** Зафиксировано разделение: `productsStore` хранит только данные (`items`), а состояния `isLoading`/`error` и жизненный цикл запроса (включая `AbortController`) — в локальном хуке `useProducts`.
- **Options considered:**
  - **A:** `productsStore` = только `items` + `setProducts`; `useProducts` (локальный `useState` + `useEffect` + `AbortController`) делает запрос, при успехе кладёт `items` в стор.
  - **B:** всё в сторе — `items`, `isLoading`, `error`, `loadProducts()` (async action в сторе), компонент вызывает `loadProducts()` в `useEffect`.
- **Decision & justification:**
  - Выбран **вариант A**. Причины: (1) повторяем паттерн Task 2 — `useEffect + AbortController`, отмена при unmount и при повторном запросе, это тот же приём, который ментор уже оценил; (2) стор остаётся «тупым хранилищем» данных — в нём нет асинхронной логики, его легко тестировать (только `set`), и легко рассуждать «что где лежит»; (3) loading/error — это **UI-время жизни** запроса (сколько компонент жив), а не долгоживущее состояние данных; их логичнее держать в хуке рядом с `useEffect`. В Task 4, скорее всего, server state переедет в TanStack Query — там loading/error и вовсе станут `isPending`/`error` из хука, а стор останется под клиентское состояние (cart, UI).
  - Учли минус варианта A: `useProducts` должен вызываться один раз (в `ProductsPage`); если его вызовут два компонента — два запроса. Пока у нас один потребитель; если понадобится больше — поднимем вызов выше по дереву или перейдём к варианту B.
- **Concepts explained:** Zustand-стор как «тупое хранилище» (данные + setters); `AbortController` в `useEffect` (cleanup отменяет запрос при unmount и при смене зависимостей); разница между «состоянием данных» (долгоживущее, в сторе) и «UI-состоянием запроса» (локальное, умирает вместе с компонентом); почему `isLoading` не обязательно жить в сторе, если его использует только один компонент.
- **TODO:** `productsStore.ts`, `useProducts.ts`, `ProductCard`, `ProductsPage` со скелетонами, `CartFlyout`, `ThemeContext`, тесты, E2E, деплой.

## 2026-12-27 — UI-состояние flyout и Layout

- **Did:** Зафиксировано, где живёт состояние «открыт/закрыт CartFlyout».
- **Options considered:** локальный `useState` в `Layout` vs флаг в Zustand-сторе (cartStore или отдельный uiStore).
- **Decision & justification:** Выбран локальный `useState` в `Layout`. Это **UI-состояние одного компонента** (Layout — единственный владелец кнопки «Cart (N)» и рендерит flyout), не глобальное; ни карточка товара, ни ThemeToggle, ни ProductsPage его не читают. Стор для этого — оверинжиниринг (YAGNI/KISS). Если в будущем flyout понадобится открывать из нескольких мест (например, после «Add to cart» сразу показывать) — тогда можно поднять в стор.
- **Concepts explained:** разница между глобальным клиентским состоянием (cart — нужен многим, меняется часто) и локальным UI-состоянием компонента (открыт ли flyout); почему не всё подряд кладут в стор.
- **TODO:** CartFlyout, unit-тесты, E2E, деплой.

## 2026-12-27 — Декомпозиция CartFlyout

- **Did:** `CartFlyout` разбит на `CartFlyout` (оболочка и композиция), `CartItemRow` (позиция с `−`/`+`/`Remove`) и `CartFooter` (итог и `Clear cart`).
- **Options considered:** оставить `CartFlyout` одним компонентом (69 строк) vs разбить по ответственностям.
- **Decision & justification:** Разбил. `CartFlyout` делал 6 вещей (aside, header, empty state, список, строка товара, footer) — это god component (SRP violation) и превышало лимит `max-lines-per-function` (50 строк). `CartItemRow` и `CartFooter` — тупые презентационные компоненты, получают props и легко тестируются отдельно.
- **Concepts explained:** SRP; разница smart/dumb компонентов; `max-lines-per-function` в Oxlint как механический сигнал о проблеме; почему `Layout` тоже надо держать тонким.
- **TODO:** Unit-тесты для CartFlyout/CartItemRow/CartFooter, E2E, деплой.

## 2026-12-27 — Закрытие CartFlyout по Esc и клику вне зоны

- **Did:** Добавлен хук `useEscapeKey`, backdrop-кнопка и обработчики закрытия flyout по Esc и клику вне зоны. `CartFlyout` разбит на `CartBackdrop`, `CartFlyoutHeader` и основную часть; `onClose` в `Layout` обёрнут в `useCallback`.
- **Options considered:** обрабатывать Esc прямо в `CartFlyout` через `useEffect` vs вынести хук `useEscapeKey`; backdrop-кнопка vs div с onClick; `useCallback` для `onClose` vs передавать нестабильную функцию.
- **Decision & justification:** Вынес `useEscapeKey` — переиспользуемо (пригодится для модалок); backdrop сделал `<button>` с `aria-label="Close cart"` — доступно и не требует `role="button"` на div; `onClose` через `useCallback`, чтобы `useEffect` в `useEscapeKey` не пересоздавался на каждом рендере `Layout`.
- **Concepts explained:** обработка клавиатурных событий в `useEffect` + cleanup; `aria-label` на декоративном backdrop (a11y без нарушения семантики); `useCallback` и почему важно для стабильности deps; порядок `z-index` для слоёв.
- **TODO:** Retry через хук в `useProducts` (заменить `window.location.reload()`); unit/E2E тесты; деплой.

## 2026-12-27 — Retry через хук в useProducts (закрытие замечания из Task 2)

- **Did:** Заменён `window.location.reload()` в `ProductsError` на настоящий retry: в `useProducts` появилась функция `load()` (через `useCallback`) и `retry()`. `load` отменяет предыдущий запрос через `controllerRef` и запускает новый; `retry` сбрасывает `isLoading`/`error` и вызывает `load`.
- **Options considered:** `retryCount` в зависимостях `useEffect` vs императивный `load()` + `controllerRef`; `window.location.reload()` vs перезапуск только запроса.
- **Decision & justification:** Выбрал императивный `load()` + `controllerRef`. Причина: `retryCount` в deps Oxlint считает лишней зависимостью (не используется в теле эффекта); `load()` решает ту же задачу без лишнего стейта и без костылей. `reload()` не подходит — теряет состояние приложения (корзина, тема). В Task 4 для серверных данных будем использовать TanStack Query с его `refetch` — там это из коробки.
- **Concepts explained:** императивный вызов загрузки через `useCallback` + `AbortController` в `ref`; отмена предыдущего запроса при повторном; почему `setState` в обработчике события (retry) допустим, а в `useEffect` — нет; стабильность `setProducts` из Zustand и deps `useEffect`.
- **TODO:** Unit-тесты (в том числе retry), E2E, деплой, PR.

## 2026-12-27 — Навигация между страницами (закрытие замечания ревью)

- **Did:** Добавлена страница `/about`, меню с `NavLink` в шапке, редирект `/` → `/products`, `vercel.json` с SPA fallback. Добавлен E2E-тест «корзина сохраняется при навигации between pages».
- **Options considered:** одна страница vs две страницы; `/about` vs `/cart`; редирект `/` → `/products` vs рендер `ProductsPage` прямо на `/`.
- **Decision & justification:** Добавил `/about` — минимальный и осмысленный переход, не превращая Mini-shop в полноценный магазин. `/products` — явный URL для `NavLink`, чтобы активный пункт подсвечивался корректно (`/` не совпадает с `/products` как pathname). `vercel.json` rewrites — нужен для прямого захода/F5 на `/about` на Vercel; без него 404 от хостинга.
- **Concepts explained:** разница между корзиной «в памяти стора» и её переносимостью между маршрутами (Zustand живёт вне React-дерева, поэтому навигация не теряет состояние); SPA fallback на Vercel; `NavLink` и активное состояние по pathname.
- **TODO:** Focus trap в CartFlyout, Zod-валидация persisted cart.

## 2026-12-27 — Focus trap и возврат фокуса в CartFlyout

- **Did:** Добавлен `useFocusTrap` (initial focus на Close, Tab/Shift+Tab цикл внутри панели, Escape закрывает, при unmount возврат фокуса на триггер). `CartFlyout` с `panelRef` + `returnFocusTo`, при пустой корзине фокус на панели. Backdrop `tabIndex={-1}`. Удалён `useEscapeKey` — заменён хуком focus trap.
- **Options considered:** `focus-trap-react` vs свой хук; `tabIndex=-1` на aside/backdrop; оставить/удалить `useEscapeKey`.
- **Decision & justification:** Свой хук без внешних зависимостей — focus management небольшая задача, focus-trap-react тянет лишний пакет. `tabIndex=-1` на aside и backdrop — focus на контейнер работает, backdrop не попадает в Tab-порядок (клик мышью работает). `useEscapeKey` удалён — логика в `useFocusTrap`.
- **Concepts explained:** focus trap (цикл Tab/Shift+Tab), return focus on unmount — стандартный a11y-паттерн модалок; `tabIndex=-1` vs `0`; focus management через `ref.current.focus()` — не «direct DOM manipulation» в смысле ТЗ (это не appendChild/setAttribute/innerHTML), а единственный React-идиоматичный способ управлять фокусом.
- **TODO:** Zod-валидация persisted cart, deploy check, PR checks.

## 2026-12-27 — Zod-валидация persisted cart (защита от битого localStorage)

- **Did:** `CartItem` выведен из `CartItemSchema` (Zod), добавлена `PersistedCartSchema`; в `persist` опции `merge` добавлена валидация persisted state. Битый `localStorage` (`items: null`, item без `quantity`, невалидный JSON) → стор стартует с пустой корзиной, приложение не падает. Тесты: `PersistedCartSchema.safeParse` (валидный / `items: null` / item без `quantity`) + интеграционный через `useCartStore.persist.rehydrate()`.
- **Options considered:** `migrate` vs `merge` в `persist`; `onRehydrateStorage` vs `merge`; Zod vs ручная проверка.
- **Decision & justification:** `merge` — единственная опция persist, которая вызывается при каждой гидратации (а не только при смене версии), поэтому именно там удобно валидировать. Zod выбран потому что уже есть в проекте (Task 2 ревью: «`as` без проверки → следующий шаг Zod»), схема читаемая, типы выводятся через `z.infer`. Ручная проверка (`Array.isArray(state.items)` и т.п.) была бы многословнее и хрупче.
- **Concepts explained:** `persist` middleware Zustand (`merge`, `migrate`, `onRehydrateStorage`, `partialize`); `safeParse` vs `parse` (первый не бросает); `useCartStore.persist.rehydrate()` для тестов; разница между «битый JSON» (не парсится) и «валидный JSON, но не та структура» (нужна Zod-валидация).
- **TODO:** Проверка деплоя, финализация PR.

## 2026-12-27 — Упрощение управления корзиной

- **Did:** Удалён focus trap, восстановлен `useEscapeKey`.
- **Options considered:** Сохранить focus trap или вернуться к простому обработчику Escape.
- **Decision & justification:** Убрал focus trap, поскольку он не требуется по ТЗ и создаёт риск штрафа за прямые DOM-операции. Сосредоточился на изучении управления состоянием.
- **Concepts explained:** Разделение обязательных требований задания и дополнительных улучшений.
- **Verification:** Lint, format и build пройдены. Unit: 52/52, E2E: 16/16. Coverage: 97.54% statements.
- **TODO:** Финальная проверка деплоя и PR.

## 2026-12-27 — Obsidian Luxury

- **Did:** Обновлена цветовая палитра, уменьшены отступы карточек, увеличено первое изображение и выделен итог корзины.
- **Options considered:** Emerald Aurora, Obsidian Luxury, Monochrome Editorial.
- **Decision & justification:** Выбран Obsidian Luxury, поскольку нейтральная графитовая палитра лучше подходит для каталога одежды, украшений и электроники.
- **Concepts explained:** CSS-переменные, тематические палитры, визуальная иерархия.
- **TODO:** Финальная проверка и деплой.

## 2026-12-27 — Миниатюры товаров в корзине

- **Did:** Добавлены изображения товаров в корзине, сохранение URL через Zustand persist, заглушка при отсутствии или ошибке загрузки изображения.
- **Options considered:** Получать изображение из productsStore или сохранять URL в CartItem.
- **Decision & justification:** Выбрано сохранение URL в CartItem, чтобы фотографии сохранялись после перезагрузки и не зависели от загрузки каталога. Поле image необязательное для обратной совместимости со старой корзиной.
- **Concepts explained:** Расширение модели состояния, обратная совместимость, иммутабельность и чистые функции.
- **Verification:** 54/54 unit tests, 16/16 E2E tests, statements 97.60%, lint, format and build passed.
