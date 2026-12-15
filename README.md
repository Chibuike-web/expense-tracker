# Expense Tracker

A Bun and Turborepo monorepo with a SvelteKit frontend, two API servers, and a shared UI package.

## Stack

- Svelte 5 and SvelteKit 3 with Vite and file-based routing
- TanStack Svelte Query for server state
- CSS custom properties and component styles
- UI SDK for dialogs, menus, popovers, drawers, and selects
- Svelte Motion for measured bottom navigation transitions
- Hono on Bun and SQLite

The frontend still uses sample transactions. Expense and category forms do not save data. The API servers can be exercised independently.

## Development

Use Node.js 22.17+ and Bun. Install dependencies and start all apps.

```bash
bun install
bun dev
```

The web app runs at `http://localhost:3000` and proxies `/api` requests to the Hono API at `http://localhost:7000`.

### Compare plain Bun routing with Hono

The API exists as two separate apps that share one database package:

```text
apps/hono/              -> Hono routes and middleware, port 7000 (used by the web app)
  src/index.ts          -> Bun.serve({ fetch: app.fetch })
  src/app.ts            -> Hono routes and middleware

apps/bun/               -> plain Bun routing, port 7001
  src/index.ts          -> Bun.serve({ routes, fetch })

packages/db/            -> SQLite client, raw .sql queries, Zod schemas
```

`bun dev` starts everything. To run one server on its own:

```bash
bun run --cwd apps/hono dev
bun run --cwd apps/bun dev
```

They use different ports, so you can also run both at once. Both read and write the same SQLite file in `packages/db/data/`, so the comparison stays focused on HTTP routing and middleware.

Compare the same endpoint on each server:

```text
Hono:      http://localhost:7000/api/health
Plain Bun: http://localhost:7001/api/health
```

## Verification

```bash
bun run lint
bun run build
```
