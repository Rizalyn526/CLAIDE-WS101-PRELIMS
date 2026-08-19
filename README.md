# Rick & Morty Explorer

A TypeScript + React single-page application built for **WS101 – Web Systems and
Technologies 1, Prelim Project**. It fetches character data from the public
**Rick and Morty API** and displays it with typed components, a generic custom
hook, and reducer/context-based state management.

## API Source

- **Rick and Morty API** — https://rickandmortyapi.com/api/character
- Free, unlimited, no API key required.

## Features

- Search characters by name (debounced input)
- Paginated results ("Prev" / "Next", driven by the API's own pagination info)
- Click a character card to open a detail modal (origin, location, species,
  status, episode count)
- Light / dark theme toggle (persisted to `localStorage`, via React Context)
- Loading / error / success states for every request
- Fully responsive grid layout

## Tech Stack

- [Vite](https://vitejs.dev/) — bundler / dev server
- [React 18](https://react.dev/) — UI library
- [TypeScript](https://www.typescriptlang.org/) (`strict: true`) — typing
- Plain CSS (CSS variables for theming, CSS Grid for layout)

## Project Structure

```
src/
├── components/
│   ├── Card.tsx            # Typed props, accepts children
│   ├── ItemList.tsx        # Renders typed Character[] with .map()
│   ├── SearchBar.tsx       # Controlled input, typed change event
│   └── CharacterModal.tsx  # Detail view (optional enhancement)
├── hooks/
│   └── useFetch.ts         # Generic useFetch<T>, discriminated union state
├── contexts/
│   └── ThemeContext.tsx    # useContext-based theme provider
├── types/
│   └── api.ts              # Interfaces for API response shapes
├── App.tsx                 # Root composition, useReducer for query state
├── App.css                 # Layout / responsive styling
└── main.tsx                # Entry point
```

## Setup Instructions

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Run the dev server**

   ```bash
   npm run dev
   ```

   Then open the URL Vite prints (usually `http://localhost:5173`).

3. **Type-check the project** (should report zero errors)

   ```bash
   npm run typecheck
   ```

4. **Build for production** (optional)

   ```bash
   npm run build
   npm run preview
   ```

## Notes on Requirements Covered

- `strict: true` in `tsconfig.json`, no `any` types anywhere (`unknown` used
  where a type genuinely isn't known yet, e.g. caught errors).
- All component props are typed via `interface`.
- `useFetch<T>` is a generic custom hook returning a discriminated union:
  `{ status: "idle" | "loading" | "success" | "error" }`.
- State management uses **both** `useReducer` (search/pagination query state
  in `App.tsx`) and `useContext` (theme, in `ThemeContext.tsx`).
- Conditional rendering covers idle/loading/error/success for every fetch.
- Character list is rendered with `.map()` over a typed `Character[]`.
