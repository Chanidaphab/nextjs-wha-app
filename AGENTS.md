<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# Repo-specific

## Commands
- `npm run dev` — dev server
- `npm run build` — production build
- `npm run lint` — ESLint (flat config at `eslint.config.mjs`)
- No test or typecheck scripts exist.

## Prisma v7 (MariaDB)
- Schema: `prisma/schema.prisma`. Generator is `prisma-client` (NOT `prisma-client-js`), output to `generated/prisma/`.
- Run `npx prisma generate` after any schema change. Output is gitignored.
- Prisma config is `prisma.config.ts` (uses `defineConfig`).
- Client is created via `@prisma/adapter-mariadb` adapter — see `src/lib/prisma.ts`.
- DB: MariaDB 11.8 on localhost:3306 via Docker (`docs/install_mariadb_with_docker.txt`).

## Tailwind v4
- No `tailwind.config.*` file. Config is inline in `src/app/globals.css` using `@theme` directive.
- PostCSS plugin: `@tailwindcss/postcss` (not `tailwindcss`).

## Route groups
- `(front)/` — main app layout with Navbar (has its own `<html>` + fonts)
- `(auth)/` — login/signup layout with separate `<html>` + Prompt Thai font
- Both re-declare `<html>`/`<body>` and import `globals.css`.

## Auth (better-auth v1.6.11)
- Server: `src/lib/auth.ts` — email+password, auto sign-in disabled
- Client: `src/lib/auth-client.ts`
- API route: `src/app/api/auth/[...all]/route.ts` (catch-all handler)
- DB tables: `user`, `session`, `account`, `verification` (from Prisma schema)

## shadcn/ui
- Style: `radix-luma`. Icon library: `remixicon`.
- Aliases: `@/components/ui`, `@/lib/utils`, `@/hooks`
- Use `npx shadcn add <component>`.

## Cart
- Zustand store with persist middleware, localStorage key `skill-cart`.
- File: `src/lib/cart-store.ts`

## Config quirks
- `next.config.ts` uses `cacheComponents: true` (Next.js 16 feature).
- Path alias `@/*` → `./src/*` (tsconfig paths).
- React 19.2.7 + Next.js 16.2.7.
## ข้อกำหนดหลัก
- แยก TypeScript Type ทุกอย่าง ออกไปไว้ที่โฟล์เดอร์ src/types
- การตั้งชื่อไฟล์ TypeScript (.ts) ให้ตั้งตามตัวอย่างนี้ คือ course-service.ts
- ห้ามใช้คำสั่ง npx prisma db push