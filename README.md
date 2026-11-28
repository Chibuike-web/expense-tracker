# Expense Tracker

A Bun and Turborepo monorepo containing a Vite React frontend, a Bun API, and a shared UI package.

## Stack

- Vite + React with React Compiler
- TanStack Router with file-based routes
- TanStack Query for server state
- StyleX for styling
- Base UI for unstyled, accessible primitives
- Bun API server

## Development

Install dependencies and start all apps:

```bash
bun install
bun dev
```

The web app runs at `http://localhost:3000` and proxies `/api` requests to the Bun API at `http://localhost:7000`.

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
