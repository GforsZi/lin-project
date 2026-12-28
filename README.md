# Portfolio

Personal portfolio website (Givaldi Gumelar Setiawan) — built with Next.js 16 (App Router), React 19, TypeScript strict, Tailwind CSS v4, shadcn/ui, and Prisma 7 + Supabase (PostgreSQL).

## Quick Start

```bash
pnpm install
cp .env.example .env   # fill in DATABASE_URL & DIRECT_URL from Supabase
pnpm db:generate       # generate Prisma Client to generated/prisma/
pnpm db:push           # sync schema to Supabase
pnpm db:seed           # populate sample data (optional)
pnpm dev               # http://localhost:3000
```

`DATABASE_URL` is used by the app at runtime (transaction pooler), `DIRECT_URL` is used by Prisma CLI (session pooler). Details in `.env.example`.

## Commands

| Command | Description |
|---|---|
| `pnpm dev` | Dev server |
| `pnpm build` | Production build (includes typecheck) |
| `pnpm lint` | ESLint |
| `pnpm exec tsc --noEmit` | Typecheck only |
| `pnpm db:generate` | Generate Prisma Client (required after schema changes) |
| `pnpm db:push` | Sync schema to database |
| `pnpm db:migrate` / `db:deploy` | Dev / production migrations |
| `pnpm db:seed` | Populate sample data |
| `pnpm db:studio` | Open Prisma Studio |
| `pnpm dlx shadcn@latest add <name>` | Add shadcn/ui component |

## Editing Content

Content is served via the `lib/data.ts` data layer. If the database is empty or not configured, the page automatically uses fallback data in `content/site.ts` — so the site runs and looks complete even without a database.

- **Fallback data & site text** (name, navbar, social media, projects, skills, experience, certificates): `content/site.ts`
- **Data getters**: `lib/data.ts`
- **Database schema**: `prisma/schema.prisma`
- **Section components**: `components/sections/`

## Structure

```
app/                    # Pages & layouts (App Router)
components/sections/    # Section components (hero, projects, skills, ...)
components/ui/          # shadcn/ui components (editable)
content/site.ts         # Fallback data + siteConfig
lib/data.ts             # Data layer (fallback DB → static)
lib/prisma.ts           # PrismaClient singleton
prisma/schema.prisma    # Database models
generated/prisma/       # Generated client output (gitignored)
```

## NixOS Notes

This development machine runs NixOS. The Prisma CLI requires `prisma-engines` (`nix profile install nixpkgs#prisma-engines`) and the `PRISMA_SCHEMA_ENGINE_BINARY` env var. Commands that connect to the database also need `LD_LIBRARY_PATH` pointing to the OpenSSL lib directory. Full details in `AGENTS.md`.
