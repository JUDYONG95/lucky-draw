# AGENTS.md — Family Day Lucky Draw

## Stack
- Next.js 16 (App Router), React 19, TypeScript (strict)
- Tailwind CSS v4 (`@import 'tailwindcss'`, `@theme inline`, `@custom-variant dark`)
- shadcn/ui new-york style, lucide-react icons
- `next-themes` (light default, dark mode toggleable)

## Package manager
pnpm@10.10.0 (pinned via `packageManager` in package.json)

## Commands
| Command | What it does |
|---------|-------------|
| `pnpm dev` | Next.js dev server on :3000 |
| `pnpm build` | `next build` (produces `.next/standalone`) |
| `pnpm start` | `next start` |
| `pnpm lint` | `tsc --noEmit` |
| `pnpm test` | `vitest run` |
| `pnpm format` | `prettier --write` |

## Architecture
- Single-page app at `src/app/page.tsx`
- Prize tiers + participants defined in `src/data/defaults.ts`
- Draw logic in `src/hooks/use-lucky-draw.ts` (name cycling + random selection)
- Confetti celebration on every win via `src/components/confetti.tsx`
- All state is client-side — no backend, no database
- Docker-ready (`Dockerfile` with multi-stage build, `output: 'standalone'`)

## Known quirks
- **TypeScript errors hidden from `next build`** — run `tsc --noEmit` separately
- **Path alias `@/*`** maps to `./src/*`
- **No API routes, no database** — pure client-side app
- **Dark mode available** via next-themes toggle in header
- **Docker build** requires `output: 'standalone'` in `next.config.ts`
