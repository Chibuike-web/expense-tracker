# Expense Tracker

A Bun and Turborepo monorepo containing a Vite React frontend, a Bun API, and a shared UI package.

## Stack

- Vite + React with React Compiler
- TanStack Router with file-based routes
- TanStack Query for server state
- StyleX for styling
- Base UI for unstyled, accessible primitives
- Native Bun API server
- Vercel AI SDK (server) and AI SDK UI for React (web)

## Development

Install dependencies and start all apps:

```bash
bun install
bun dev
```

The web app runs at `http://localhost:3000` and proxies `/api` requests to the Bun API at `http://localhost:7000`.

### API server

The web app uses native Bun routing on port 7000.

```text
apps/bun/               -> Bun.serve routes and HTTP server
  src/index.ts          -> server entry point
  src/app.ts            -> API routes
packages/db/            -> SQLite client, raw SQL queries, Zod schemas
```

Run just the API:

```bash
bun run --cwd apps/bun dev
```

Health endpoint: http://localhost:7000/api/health

## AI SDK

The API depends on `ai`; the web app depends on `ai` and `@ai-sdk/react` for AI SDK UI hooks. No model route, provider credentials, or UI changes are included yet. Components can be styled with the existing StyleX design system.

## Verification

```bash
bun run --cwd apps/bun test
bun run --cwd packages/db test
bun run lint
bun run build
```
