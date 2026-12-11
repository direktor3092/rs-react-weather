# Decision log — Weather Dashboard (Task 1)

# Changelog

## 2026-12-10 — Project Setup & Strategy

- **Did:** Created repository from `rs-react-setup` template with all branches. Created working branch `functional-components_direktor3092`. Ran `pnpm install`. Verified that Oxlint, Oxfmt, Husky, and Vitest are pre-configured.
- **Options considered:** N/A for setup.
- **Decision & justification:** N/A for setup.
- **Concepts explained:** AI explained how the pre-configured Husky hooks and the `only-allow pnpm` script work.
- **TODO:** Start Feature 2 (SearchBar and Units Selector).

## 2026-12-10 — Component Decomposition

- **Did:** Planned the component tree for the Weather Dashboard.
- **Options considered:** How to break down the UI.
- **Decision & justification:** I chose the structure: `App` -> `SearchBar`, `WeatherCard`, `SavedLocations` -> `SavedLocationItem`. This separates concerns (search logic, display logic, and list logic) and avoids a "god component".
- **Concepts explained:** AI explained the benefits of component decomposition and the Single Responsibility Principle (SRP).
- **TODO:** Implement SearchBar.

## 2026-12-10 — State Management Choice for SavedLocations

- **Did:** Chose the state management tool for the saved locations collection and fetch lifecycle.
- **Options considered:** `useState` vs `useReducer` for managing an array of objects with per-item status (`idle | loading | success | error`).
- **Decision & justification:** I chose `useReducer` because using `useState` would require complex nested state updates (e.g., mapping through the array to update a single item's status). `useReducer` allows dispatching clean actions like `{ type: 'FETCH_START', id }`, keeping the update logic pure and easy to unit test.
- **Concepts explained:** AI explained the trade-offs between local state updates and centralized reducer logic.
- **TODO:** Implement SearchBar.

## 2026-12-10 — Implemented SearchBar and App Layout

- **Did:** Created `SearchBar` component with controlled inputs for city and units. Typed props correctly (`onSearch` callback). Connected it to `App.tsx` and verified that data flows up to the parent.
- **Options considered:** How to pass data from child to parent. Criteria: React data flow (top-down), avoiding prop drilling at this stage.
- **Decision & justification:** Passed a callback function `onSearch` as a prop. This is the standard React way to lift state up.
- **Concepts explained:** Controlled vs uncontrolled components, `React.FormEvent` typing, lifting state up.
- **TODO:** Implement Feature 3 (fetch API, loading, error) using `useEffect`.

## 2026-12-10 — Race Condition Protection

- **Did:** Chose a mechanism to prevent stale responses in `useEffect`.
- **Options considered:** `ignore` boolean flag vs `AbortController`.
- **Decision & justification:** I chose AbortController because it physically cancels the request and saves network bandwidth.

## 2026-12-10 — Implemented Weather Fetching

- **Did:** Implemented two-step API fetching (Geocoding -> Weather) inside `useEffect` using `AbortController`.
- **Options considered:** N/A (execution of previous decision).
- **Decision & justification:** N/A.
- **Concepts explained:** How to chain async requests, how to handle `AbortError` gracefully in a `try/catch` block, and how to prevent state updates after unmount.
- **TODO:** Extract `WeatherCard` component and start Feature 4 (`SavedLocations` with `useReducer`).

## 2026-12-10 — Extracted WeatherCard Component

- **Did:** Refactored `App.tsx` by extracting the weather display logic into a separate `WeatherCard` component.
- **Options considered:** Keep the weather display inline in `App.tsx` vs. extracting it. Criteria: SRP (Single Responsibility Principle), avoiding "god components", reusability.
- **Decision & justification:** Extracted to `WeatherCard`. `App` should handle state and data fetching, while dumb components handle rendering. Passed `cityName`, `temperature`, and `units` as props.
- **Concepts explained:** Smart vs Dumb components, prop passing, and why it's important to type props strictly.
- **TODO:** Implement Feature 4 (SavedLocations using useReducer).

## 2026-12-10 — Implemented savedLocationsReducer

- **Did:** Created pure reducer function for managing saved locations and their fetch lifecycle. Defined strict TS types in `types.ts`.
- **Options considered:** N/A (implementing the chosen `useReducer` pattern).
- **Decision & justification:** N/A.
- **Concepts explained:** Immutability in React state, writing pure reducers, and the `switch` statement pattern for actions.
- **TODO:** Build `SavedLocations` UI component and hook up "Add to saved" button.

## 2026-12-10 — Extracted useWeather Custom Hook

- **Did:** Extracted the `useEffect` and fetching logic from `App.tsx` into a reusable custom hook `useWeather`. Fixed linter warnings about max lines per function and unused variables.
- **Options considered:** Keep fetching logic inline in `App.tsx` vs extracting to a custom hook.
- **Decision & justification:** Extracted to a custom hook. `App.tsx` was becoming a "god component" and exceeded the linter's line limit. The hook separates data-fetching concerns from UI rendering and makes the fetch logic testable in isolation.
- **Concepts explained:** Custom hooks, separation of concerns, how linters enforce code quality, and passing parameters to a hook.
- **TODO:** Implement SavedLocations UI and "Save" button.

## 2026-12-12 — Implemented Save Location functionality

- **Did:** Added a "Save Location" button to `WeatherCard` and implemented `handleSaveLocation` in `App.tsx` to dispatch the `ADD` action. Verified that the saved locations counter increments correctly.
- **Options considered:** N/A (implementing the previously chosen `useReducer` architecture).
- **Decision & justification:** N/A (execution of architectural decisions).
- **Concepts explained:** Generating unique IDs with `crypto.randomUUID()`, passing callback functions as props (lifting state up), and dispatching actions to update state.
- **TODO:** Build `SavedLocations` UI component to render the saved list and implement Remove/Refetch actions.

## 2026-12-12 — Refactored Hooks and Fixed React 19 Linter Error

- **Did:** Extracted `useSavedLocations` hook to keep `App.tsx` clean (under 50 lines). Fixed the `react(set-state-in-effect)` linter error by moving the `setIsLoading` logic out of the `useEffect` and into the render phase (as recommended by React 19 docs). Verified `AbortController` works via Network tab (Slow 3G test).
- **Options considered:** Ignore linter warning vs refactor.
- **Decision & justification:** Refactored. Ignoring linter rules or using `@ts-ignore` is penalized by the course. Moving state updates to the render phase prevents cascading renders and improves performance.
- **Concepts explained:** React 19 cascading renders, `prevCity` state tracking, separation of fetching logic.
- **TODO:** Build `SavedLocations` UI and add Remove/Refetch actions.
