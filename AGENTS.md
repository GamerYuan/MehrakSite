# AGENTS.md — MehrakSite

## Stack
- Vue 3 (Composition API, `<script setup>`, **plain JS** — no TypeScript)
- Vite 7, Tailwind CSS v4 (via `@tailwindcss/vite` plugin, not PostCSS)
- shadcn-vue components with Reka UI and Lucide icons
- vue-router with hash-smooth scroll behavior
- Deployed to Cloudflare Pages via Wrangler

## Commands
- `npm run dev` — Vite dev server
- `npm run build` — production build to `dist/`
- `npm run deploy` — build + `wrangler deploy` (Cloudflare Pages)
- `npm run test` / `npm run test:ci` — vitest
- `npm run lint` / `npm run lint:fix` — oxlint
- `npm run format` — oxfmt on src/

## DX / Tooling
- oxlint (`.oxlintrc.json`) — linter; `no-undef` is error-level, `globalThis` is in globals
- oxfmt (`.oxfmtrc.json`) — formatter; 2-space indent, double quotes, trailing commas, 100-char width
- `jsconfig.json` — `@/*` path alias maps to `./src/*`
- `.editorconfig` — 2-space indent, LF line endings, final newline

## Environment
- `VITE_APP_BACKEND_URL` — backend API base URL (set in `.env` / `.env.local`)
- `.env.local` overrides `.env` for local dev

## Auth & API
- Auth is cookie-based via Discord OAuth (no localStorage user data)
- `src/composables/useAuth.js` — `useAuth()` composable manages auth state
  - `normalizeUser()` handles both camelCase and PascalCase API responses
  - `setAuthState()` syncs state between the router guard and useAuth
  - `fetchUser()` fetches `/users/me` with inflight deduplication
  - `login()` redirects to Discord OAuth; `logout()` hits `/auth/logout` then redirects home
- `src/composables/useApi.js` — all API calls go through `apiFetch` / `apiFetchJson`
  - Uses `credentials: "include"` (cookie-based sessions)
  - Auto-redirects to `/` on 401 (pass `skipAuthRedirect: true` to suppress)
  - Also exports standalone functions (`standaloneApiFetch`, `standaloneApiFetchJson`) for use outside Vue components

## Routing (`src/router/index.js`)
- Public routes: `/`, `/docs`, `/privacy`, `/terms`
- Dashboard (auth-guarded): `/dashboard` with children
- Games: `/dashboard/:game` where `:game` must match a `routeKey` from `gameMeta`
- Router guard: fetches `/users/me`, normalizes response, syncs with useAuth state. Redirects to Discord OAuth on 401. Checks `meta.requireAuth`, `meta.requireSuperAdmin`, `meta.requireGamePermission`, `meta.requireAnyPermission`, `meta.requireGameCapability`, `meta.requireGameFeature`

## Game System
- **Game definitions:** `src/configs/gameMeta.js` — labels, colors, permissions, routeKeys
- **Game configs:** `src/configs/gameConfigs.js` — endpoints, servers, tabs, character inputs
- Games with routes: `genshin`, `hsr`, `zzz`, `hi3` (Tears of Themis has no route)
- Per-game composables live in `src/composables/game/`
- Per-game UI components live in `src/components/game/`

## Theme
- Dark-first command-deck theme: near-black blue-tinted surfaces, layered 1px borders,
  restrained elevation, and a teal/jade brand accent; light mode is fully supported as a
  derived counterpart.
- Light/dark via `useTheme()` composable; toggles `.dark` class on `<html>`
- CSS custom properties in `src/style.css` define semantic tokens for both themes
- shadcn-vue semantic tokens follow the `.dark` selector

## Styling
- Tailwind CSS v4 via Vite plugin (no `tailwind.config.js` needed)
- Custom dark variant: `@custom-variant dark (&:is(.dark *));` in `src/style.css`
- CSS custom properties (`--bg-page`, `--text-primary`, etc.) for themed values
- Typography uses Space Grotesk for display, Inter for body, and JetBrains Mono for
  technical labels; all three are bundled locally via Fontsource in `src/main.js`.
- Shared UI primitives live in `src/components/ui/`: `PageHeader`, `SurfaceCard`,
  `EmptyState`, `StatusPill`, `SectionRule`, `FileUploadField`, and `LegalLayout`.
- Game colors have one source of truth in `src/configs/gameConfigs.js` and are exposed
  through the scoped `--game-color` custom property.
- No literal hex, rgba, or gray palette colors outside `src/style.css`; use semantic tokens
  and the game-color custom property instead.
