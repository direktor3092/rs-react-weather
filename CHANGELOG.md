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

## 2026-12-12 — Implemented SavedLocations UI and Remove Action

- **Did:** Created `SavedLocations` and `SavedLocationItem` components. Rendered the saved list on the screen and connected the `REMOVE` action to the delete button.
- **Options considered:** Keep the list rendering inline in `App.tsx` vs extracting components. Criteria: separation of concerns, avoiding god components.
- **Decision & justification:** Extracted to separate components. The list logic is now decoupled from the search logic, and `SavedLocationItem` can be reused or tested independently.
- **Concepts explained:** Rendering lists with `.map()`, using the `key` prop (using `id` instead of array index), and lifting callbacks (`onRemove`) through component trees.
- **TODO:** Implement refetch (refresh weather) for each saved location.

## 2026-12-12 — Implemented Refetch for Saved Locations

- **Did:** Added a "Refresh" button to `SavedLocationItem` and implemented `refetchLocation` in `useSavedLocations`. The per-item fetch lifecycle (`loading` -> `success`/`error`) is now fully working.
- **Options considered:** N/A.
- **Decision & justification:** N/A.
- **Concepts explained:** Handling async operations for individual items in an array, updating specific items immutably using `map` in the reducer, and managing per-item loading states.
- **TODO:** Implement `useLocalStorage` to persist data.

## 2026-12-12 — Implemented useLocalStorage Custom Hook

- **Did:** Created `useLocalStorage` custom hook for persistent state. Integrated it with `useSavedLocations` to ensure saved locations survive page reloads.
- **Options considered:** Inline `localStorage` logic in the component vs custom hook. Criteria: reusability, separation of concerns, clean architecture.
- **Decision & justification:** Extracted to `useLocalStorage`. It's a reusable hook that can store any serializable data, keeping components clean and adhering to the DRY principle. Added `try/catch` blocks for robust error handling.
- **Concepts explained:** Lazy state initialization in `useState`, `as const` assertion, and synchronizing React state with browser storage using `useEffect`.
- **TODO:** Implement Error Boundary.

## 2026-12-12 — Error Boundary Architecture Decision

- **Did:** Decided on the placement and fallback UI for the Error Boundary.
- **Options considered:** Wrap the whole `App` vs. targeted components (`WeatherCard`, `SavedLocations`).
- **Decision & justification:** I chose targeted placement. Wrapping the whole app would crash the entire UI on a minor component failure. The test button will be placed discreetly at the bottom, so it doesn't interfere with the main interface but is easily accessible to reviewers.
- **Concepts explained:** Why Error Boundaries must be class components (lack of hook equivalents for `getDerivedStateFromError`), and what errors they do/don't catch.
- **TODO:** Implement `ErrorBoundary` class component and the test trigger button.

## 2026-12-12 — Implemented Error Boundary and Test Trigger

- **Did:** Created a class-based `ErrorBoundary` component and a `TestErrorButton` that throws during render. Wrapped the `WeatherCard` in the boundary to prevent the whole app from crashing.
- **Options considered:** Wrapping the whole `App` vs. targeted components.
- **Decision & justification:** Targeted placement. It preserves the rest of the UI (search, saved locations) if the weather card crashes. The test button throws during the render phase (not in `onClick`), which is required for React to catch it.
- **Concepts explained:** Class components, `getDerivedStateFromError`, `componentDidCatch`, and the difference between render errors (caught) and event handler errors (not caught).
- **TODO:** Setup Vitest and React Testing Library for Feature 8 (Unit Tests).

## 2026-12-12 — Extracted ResultsArea Component

- **Did:** Extracted the results rendering logic from `App.tsx` into a new `ResultsArea` component to fix the `max-lines-per-function` linter warning. Moved the `SearchParams` interface to `types.ts`.
- **Options considered:** N/A (fixing linter warning).
- **Decision & justification:** Extracting keeps `App` focused on state and data fetching, while `ResultsArea` handles the presentation. This improves readability and maintainability.
- **Concepts explained:** Component decomposition, passing multiple props, and keeping components small to satisfy linter rules.
- **TODO:** Add unit tests for components and the custom hook.

## 2026-12-12 — Prevented Duplicate Locations

- **Did:** Added a check in `saveLocation` to prevent adding the same city (with the same units) multiple times.
- **Options considered:** Allow duplicates (easier) vs. prevent duplicates (better UX).
- **Decision & justification:** Chose to prevent duplicates using `.some()`. It improves user experience and keeps the list clean, even though the basic spec didn't explicitly forbid duplicates.
- **Concepts explained:** Using array methods like `.some()` for validation, and checking state before dispatching actions.
- **TODO:** Write unit tests.

## 2026-12-12 — Achieved Test Coverage and Finalized Testing

- **Did:** Added final unit tests for `useWeather`, `useSavedLocations`, and edge cases for `useLocalStorage` and the reducer. Achieved 85.82% Statement coverage and 64.47% Branch coverage, exceeding all RS School thresholds.
- **Options considered:** Testing implementation details vs. user behavior.
- **Decision & justification:** Used RTL to test components by finding elements the way a user would (roles, placeholder text). Mocked `fetch` using `vi.stubGlobal` to ensure no real network requests were made during tests. Did not aim for 100% coverage as testing trivial branches (like abort errors) is an anti-pattern and wastes time.
- **Concepts explained:** `waitFor` for async state updates, mocking global APIs, `renderHook` for custom hooks, and `act()`.
- **TODO:** Final deploy check and Pull Request creation.

## 2026-12-12 — Implemented Modern UI and Styling

- **Did:** Applied a custom Glassmorphism design using vanilla CSS. Added a custom font (Inter). Styled the search form, weather card, saved list, and Error Boundary fallback UI.
- **Options considered:** Tailwind CSS vs Vanilla CSS.
- **Decision & justification:** Chose Vanilla CSS. It keeps the project dependency-free and demonstrates a strong understanding of core CSS (Flexbox, gradients, backdrop-filter) without relying on utility classes.
- **Concepts explained:** CSS class decomposition, pseudo-classes (`:hover`), and fixing layout shifts by changing the DOM structure in `ResultsArea`.
- **TODO:** Fix the bug where saved locations don't show cached temperature immediately.

## 2026-12-12 — Fixed Cached Temperature Display Bug

- **Did:** Updated `SavedLocationItem` to show the cached temperature immediately after saving, without waiting for a refetch. Updated the corresponding unit test.
- **Options considered:** Force a refetch on save vs. displaying the already fetched weather data.
- **Decision & justification:** Displaying cached data. The weather data was already fetched and saved in the object. Forcing a refetch would waste API calls and confuse the user (they'd see "Updating..." immediately after saving).
- **Concepts explained:** React conditional rendering, understanding how state updates propagate to child components.
- **TODO:** Create Pull Request.

## 2026-12-13 — Refactoring based on Code Review

- **Did:** Fixed `WeatherData` structure to match the exact task requirements (`tempC`, `code`, `fetchedAt`). Fixed the same-city search issue by adding a `timestamp` to `searchParams`. Rewrote `refetchLocation` to be driven by `useEffect` with proper `AbortController` cleanup, as strictly required by Feature 6. Checked `response.ok` for HTTP errors.
- **Options considered:** Leave as is vs Refactor to strict compliance.
- **Decision & justification:** Refactored. The task strictly defines the `SavedLocation` shape and requires all requests to be inside `useEffect`. Aligning the code with the spec prevents point deductions during cross-check and ensures robust error handling.
- **Concepts explained:** Strict TypeScript adherence, triggering `useEffect` with object references (timestamps), and managing async operations via state triggers.
- **TODO:** Final Pull Request update.

## 2026-12-13 — Final Fixes Based on Second Code Review

- **Did:** Fixed the concurrent refetch bug by using a `timestamp` trigger object. Ensured data integrity by always fetching in Celsius and converting to Fahrenheit only for display (to strictly match `tempC` naming).
- **Options considered:** Single `refetchTarget` vs Timestamp Object.
- **Decision & justification:** I used `useLocalStorage` + a pure `reducer` function instead of `useReducer`. This hybrid approach allows the reducer to be unit-tested perfectly while retaining persistence. I also updated the API calls to always fetch Celsius, converting to Fahrenheit only on the UI layer to respect the spec's `tempC` field.
- **Concepts explained:** Avoiding race conditions with `useEffect` cleanup, separation of data model and display logic (Celsius vs Fahrenheit), and timestamp-based effect triggering.

## 2026-12-13 — Final Bug Fixes & Accessibility

- **Did:** Fixed concurrency issue by adding `FETCH_ABORT` action. Resolved the `loading` state persistence bug by resetting interrupted statuses on mount. Added `encodeURIComponent` for city names. Improved error messages.
- **Options considered:** Aborting without status change vs Setting to idle.
- **Decision & justification:** Used `FETCH_ABORT` to set status back to `idle` so users can retry. Comparison of duplicates changed from name to coordinates. Added `aria-label` to inputs for screen readers.
- **Concepts explained:** AbortController cleanup nuances, derived state, and semantic HTML.

## 2026-12-13 — Final QA Fixes & Test Expansion

- **Did:** Extracted `useRefetch` hook to fix the max-lines linter warning. Updated error messages to be user-friendly in Russian. Added missing tests for `FETCH_ABORT` and an integration test for the App component. Removed duplicate headers in CHANGELOG. Kept `package-lock.json` as it was part of the original template and does not interfere with `pnpm`.
- **Options considered:** Map of AbortControllers vs Documented Behavior.
- **Decision & justification:** Kept the single `refetchTarget` and documented the behavior. If a user clicks two refreshes rapidly, the first one aborts and resets to idle. I decided this is acceptable for the scope of Task 1, as it prevents crashes and maintains a clean UI.
- **Concepts explained:** Abstracting side-effects into custom hooks, integration testing with mocked `fetch`, and error handling UX.
