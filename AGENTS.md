<!-- BEGIN:nextjs-agent-rules -->

# Next.js: ALWAYS read docs before coding

Before any Next.js work, find and read the relevant doc in `node_modules/next/dist/docs/`. Your training data is outdated — the docs are the source of truth.

<!-- END:nextjs-agent-rules -->

# Repository Guide for OpenCode & AI Agents

## 🚀 Core Tooling & Developer Commands

This repository uses **Bun** as its package manager and ultra-fast Rust-based tools for linting and formatting.

- **Development Server:** `bun dev`
- **Production Build:** `bun run build`
- **Linting:** `bun run lint` (runs `oxlint`)
- **Formatting:** `bun run fmt` (runs `oxfmt`). Enforces strict import sorting and sorts Tailwind classes.
- **Testing:** `bun run test` (runs `vitest` / currently no tests exist but setup is active)
- **Type Checking:** `bun x tsc --noEmit`
- **Spell Checking:** `bun x cspell` (configured via `cspell.json`)
- **Style Linting:** `bun x stylelint "**/*.css"`

_Verification flow before staging/commits:_ `bun run fmt -> bun run lint -> bun x tsc --noEmit`

---

## 🔑 Environment Setup

This project uses dynamic environment validation via Zod in `lib/env.ts`.

A `.env` file **must** be present in the workspace root with the following variables to build or run the application:

```ini
SPOTIFY_CLIENT_ID=...
SPOTIFY_CLIENT_SECRET=...
GITHUB_TOKEN=...
```

Missing or empty values will cause the runtime and build process to crash immediately at startup/compile-time.

---

## 🧱 Architecture & The Bento Grid System

This is a personal portfolio site powered by a modular **Bento Grid System** under `features/bento/`.

- **Page Entrypoint:** `app/(main)/page.tsx` parses `bento.config.json` via `parseBentoConfig()` and passes it to the `<Bento>` grid.
- **Bento Component:** `features/bento/index.tsx` iterates over the config items and processes them sequentially through the registered handlers in the `registry`.
- **Zod Schema:** `features/bento/schema.ts` defines `BentoItemSchema` as a discriminated union over item types (`text`, `image`, `link`, `identity`, `custom`).
- **Modular Handlers:** Handlers are implemented in `features/bento/core/handlers/` (e.g., `handler-github.tsx`, `handler-track.tsx`) and registered in `features/bento/core/index.ts`.

### Adding a new Bento Card Type:

1.  Define the new schema under `BentoItemSchema` in `features/bento/schema.ts`.
2.  Implement a handler function under `features/bento/core/handlers/` implementing the `BentoHandler` type.
3.  Add the new handler to the `registry` array in `features/bento/core/index.ts`.
4.  Update the configuration in `app/(main)/bento.config.json`.

---

## 🎨 UI & Styling Standards

- **CSS & Tailwind:** Uses Tailwind v4 (`@tailwindcss/postcss`). The entrypoint is `app/globals.css`.
- **Components:** Uses Shadcn UI (`radix-nova` style) with Lucide icons (`lucide-react`).
- **Custom Registries:** `components.json` is configured to fetch extra components from `@mapcn` and `@magicui`.