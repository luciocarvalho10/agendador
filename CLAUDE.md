# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Project

Barbershop booking app ("agendador"): users browse/search barbershops, view services, and book a time slot after signing in with Google. UI text and error messages are in Brazilian Portuguese.

Stack: Next.js 16 (App Router, React Compiler enabled), React 19, Prisma 7 + PostgreSQL, NextAuth v4, Tailwind v4, shadcn/ui (`base-nova` style, built on `@base-ui/react`), react-hook-form, date-fns, sonner.

## Commands

```bash
npm run dev          # dev server on :3000
npm run build        # production build (also type-checks)
npm run lint         # eslint over app/ only
npm run lint:fix
npm run format       # prettier over app/
npx prisma migrate dev     # apply/create migrations (reads DATABASE_URL via prisma.config.ts)
npx prisma generate        # regenerate client into prisma/generated/prisma
npx prisma db seed         # runs `tsx prisma/seed.ts` (tsx is not a dependency; npx fetches it)
```

There is no test suite.

Required env (`.env`): `DATABASE_URL`, `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, plus NextAuth's `NEXTAUTH_SECRET`/`NEXTAUTH_URL`.

## Git hooks

- `pre-commit` runs lint-staged (`eslint --fix` + `prettier --write` on staged `.ts/.tsx`).
- `commit-msg` runs `git-commit-msg-linter`: messages must follow Conventional Commits (`feat: ...`, `fix: ...`). Existing history uses Portuguese descriptions.

## Architecture

- **Routes** (`app/`): `/` home, `/barbershops` (search results driven by `title` / `service` searchParams), `/barbershops/[id]` (detail + services + booking), `/bookings` (user's bookings), `/api/auth/[...nextauth]`. Pages are async Server Components that query Prisma directly via `db`.
- **Underscore folders** (`_components`, `_actions`, `_lib`, `_providers`, `_constants`) are private, non-routed folders. `_components/ui` holds shadcn-generated primitives; add new ones via the shadcn CLI (`components.json`).
- **Data access**: `app/_lib/prisma.ts` exports `db`, a `PrismaClient` using the `@prisma/adapter-pg` driver adapter (required in Prisma 7), cached on `global` outside production. The client is generated to `prisma/generated/prisma` (committed to git) and imported from `@/prisma/generated/prisma/client`, not `@prisma/client`.
- **Mutations / client-side reads** go through Server Actions in `app/_actions` (`'use server'`), e.g. `createBooking` (checks `getServerSession(authOptions)`, then `revalidatePath`) and `getBookings` (used by the booking sheet to compute taken slots for a day).
- **Auth**: `app/_lib/auth.ts` defines `authOptions` (Google provider + Prisma adapter, database sessions). The `session` callback adds `user.id` to the session. Client components get the session through `AuthProvider` (`SessionProvider`) in the root layout.
- **Decimal serialization**: `BarbershopService.price` is a Prisma `Decimal`, which can't cross the Server→Client component boundary. Convert with `app/_lib/servicePriceDecimalToNumber.ts` before passing services to client components.
- Remote images are only allowed from `utfs.io` (`next.config.ts`).

## Conventions

- Path alias `@/*` maps to the repo root.
- Prettier: single quotes (JSX too), semicolons, trailing commas, `arrowParens: avoid`, Tailwind class sorting. Imports sorted by `eslint-plugin-simple-import-sort`.
- Component files are camelCase (`bookingItem.tsx`) with default-exported PascalCase components.
- Prisma agent skills live in `.agents/skills` (mirrored in `.windsurf/skills`); use them for Prisma 7 specifics.
