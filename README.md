# Mehrak Dashboard

Vue 3 dashboard for managing HoYoLAB-linked game accounts (Genshin Impact, Honkai: Star Rail, Zenless Zone Zero, Honkai Impact 3rd). Powered by [MehrakBot](https://github.com/GamerYuan/MehrakBot). Deployed to Cloudflare Pages.

## Stack

- Vue 3 (Composition API, `<script setup>`, plain JS)
- Vite 7, Tailwind CSS v4
- shadcn-vue components with Reka UI and Lucide icons
- vue-router, Vitest, oxlint, oxfmt

## Commands

```sh
npm run dev        # Vite dev server
npm run build      # production build to dist/
npm run deploy     # build + wrangler deploy (Cloudflare Pages)
npm run test       # vitest (watch mode)
npm run test:ci    # vitest (single run)
npm run lint       # oxlint
npm run lint:fix   # oxlint --fix
npm run format     # oxfmt on src/
```

## Setup

1. `npm install`
2. Copy `.env.example` to `.env.local` and fill in the values
3. `npm run dev`

See `.env.example` for required environment variables.

## Runtime requirements

Use Node.js 24 LTS or a newer supported release. The required version range is declared in `package.json`; CI uses the Node.js 24 release line.

Cloudflare's Vite plugin and Wrangler currently pin Miniflare 5 alpha transitively for local preview. It is intentionally kept in the lockfile rather than added as a direct application dependency.

## License

GPL-3.0 — see [LICENSE.txt](LICENSE.txt)
