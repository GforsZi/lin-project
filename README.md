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
