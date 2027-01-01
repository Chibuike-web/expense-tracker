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
cp apps/web/.env.example apps/web/.env
cp apps/bun/.env.example apps/bun/.env
bun dev
```

The web app runs at `http://localhost:3000` and calls the Bun API directly at `http://localhost:7000`. The Vite proxy is not used.

- `apps/web/.env`: `VITE_API_URL=http://localhost:7000` (API origin, no `/api` suffix).
- `apps/bun/.env`: `WEB_ORIGIN=http://localhost:3000` (allowed browser origin).

Use `apiUrl("/api/expenses")` from `src/utils/api.ts` to construct request URLs. The existing UI still uses local fixtures; API-backed features can use this helper.

For production, set `VITE_API_URL` to the deployed API's HTTPS origin **before building** the frontend, and set `WEB_ORIGIN` on the API server to the deployed frontend's exact origin. Do not use localhost for production. The variables contain public origins, not secrets. CORS is not authentication; keep the API private until authentication is implemented.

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
