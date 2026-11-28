# Expense Tracker Learning Plan

This project is a practical path through TanStack Router, TanStack Query, Bun, Hono, Node.js concepts, SQL, Drizzle ORM, Drizzle Studio, Supabase, storage, and realtime communication.

## Current progress

Last updated: 2026-09-24. Verified: `bun test apps/api/__tests__` → 45 pass, 0 fail. `bun run --cwd apps/web typecheck` → **3 errors** (the sidebar links to `/recurring`, `/reports` and `/budgets`, which have no routes). Open bugs are tracked in `BUGS.md`.

### Where things stand

```text
Browser → TanStack Router → TanStack Query → Hono route → SQLite
  done        done (static UI)   not wired       done         done
```

The web app and the API both work on their own, but they are not connected yet. The Vite `/api` proxy exists, but no page fetches from it. The dashboard and expense pages still render hard-coded sample data.

| Stage | Status | Notes |
| --- | --- | --- |
| First milestone | Mostly done | Health endpoint and `/dashboard` route exist. The web app does not display the health response yet. |
| 1. TanStack Router | In progress | Done: file routes, the `_app` layout with a collapsible sidebar, `/` redirecting to `/dashboard`, `/expenses`, `/expenses/$expenseId` (route param), and `/expenses?category=&page=` (search params). Missing: `/settings`, loaders, pending/error components, and routes for the sidebar links that fail typecheck. The add-expense dialog does not submit. |
| 2. Bun + Hono API | In progress | Done: `GET /api/health`, `GET /api/expenses` (category filter + pagination), `POST /api/expenses`, `GET`/`POST /api/categories`, Zod validation, JSON content-type check, 16 KB body limit, secure headers, JSON 404/500 handlers. A second, plain Bun server exists for comparison. Missing: `GET`/`PATCH`/`DELETE /api/expenses/:id` (return `501`), env vars, logging, CORS (the Vite proxy is used instead). |
| 3. SQL | In progress | Uses **SQLite** (`bun:sqlite`), not PostgreSQL yet. `categories` + `expenses` with primary and foreign keys, `CHECK`, indexes, and an `updated_at` trigger. Queries cover joins, pagination, and grouping by category (`getCategorySummary`). Missing: monthly grouping, transactions, `accounts`/`budgets`/`users`, and migrations (see BUG-004). |
| 4. Drizzle | Not started | `src/db/seed.ts` is empty. |
| 5. TanStack Query | Not started | `QueryClient` is set up in `main.tsx`, but no queries or mutations exist yet. |
| 6. Testing | Started (backend) | 45 Bun tests: DB query tests plus Hono handler/outcome tests on in-memory SQLite. BUG-001 and BUG-002 were found and fixed through them. No frontend tests yet. |
| 7–11 | Not started | Auth, budgets/reports, storage, realtime, background jobs. |

### Final feature sequence checklist

- [x] 1. Health endpoint
- [~] 2. Router-based dashboard: UI built with sample data
- [~] 3. Expense CRUD API: list and create done; `:id` routes return `501`
- [~] 4. Raw SQL database: SQLite schema and queries; PostgreSQL not yet
- [ ] 5. Drizzle schema and migrations
- [ ] 6. TanStack Query integration
- [~] 7. First tests: unit, handler and database tests done; component tests not yet
- [~] 8. URL filters and pagination: API and URL search params exist but aren't connected
- [ ] 9–18. Not started

### Suggested next steps

1. Fix the web typecheck. Either add stub routes for `/recurring`, `/reports` and `/budgets`, or remove those sidebar links until those stages begin.
2. Finish Stage 2 CRUD: wire `GET`/`DELETE /api/expenses/:id` to the existing `getExpense`/`deleteExpense`, then add `PATCH`. Write a failing test first for each.
3. Fix BUG-003 (the production build crashes on startup) and fill in `seed.ts`.
4. Connect the first page: display `GET /api/health` with `useQuery`, then replace the sample data on `/expenses` with `GET /api/expenses`, covering loading, error, empty and success states.

## Where to start first

Start with the existing web app and API boundary. Do not add authentication, Supabase, uploads, or WebSockets yet.

### First milestone: understand the current flow

1. Run the web app and API locally.
2. Trace `apps/web/src/main.tsx`.
3. Trace the root and `_app` routes.
4. Follow the home-page query to `/api/posts`.
5. Replace the placeholder posts endpoint with `GET /api/health`.
6. Display the API health response in the web app.
7. Add a `/dashboard` route and navigate to it with TanStack Router.

The goal is to understand this flow:

```text
Browser → TanStack Router → TanStack Query → Hono route → API response
```

## Stage 1: TanStack Router

Build the application shell and learn navigation before adding persistence.

Practice:

- File-based routes
- Nested layouts
- Route parameters
- Search parameters
- Route loaders
- Pending and error components
- Protected-route structure, without authentication initially

Create these pages:

```text
/
/dashboard
/expenses
/expenses/$expenseId
/settings
```

Use search parameters for filters such as category, date range, and page number.

## Stage 2: Bun, Hono, and HTTP APIs

Turn `apps/api` into a small but real API.

Learn:

- Bun scripts and environment variables
- Hono routing and middleware
- Request validation
- JSON responses
- HTTP status codes
- CORS
- Error handling
- API logging

Start with:

```text
GET    /api/health
GET    /api/expenses
GET    /api/expenses/:id
POST   /api/expenses
PATCH  /api/expenses/:id
DELETE /api/expenses/:id
```

## Stage 3: SQL fundamentals

Use PostgreSQL and write the SQL manually before introducing Drizzle.

Start with:

```text
categories
expenses
```

Then add:

```text
accounts
budgets
users
```

Practice:

- Primary and foreign keys
- Constraints
- Joins
- Aggregations
- Grouping by category and month
- Pagination
- Indexes
- Transactions

Build reports for monthly totals, spending by category, and largest expenses.

## Stage 4: Drizzle ORM and Drizzle Studio

Translate the SQL model into typed Drizzle schema definitions.

Learn:

- Schemas and relations
- Migration generation
- Applying migrations
- Type-safe queries
- Transactions
- Seed data
- Drizzle Studio

Suggested location:

```text
apps/api/src/db/client.ts
apps/api/src/db/schema.ts
apps/api/src/db/relations.ts
apps/api/src/db/seed.ts
```

For each important query, keep the original SQL example in a short note or comment so the relationship between SQL and Drizzle remains visible.

## Stage 5: TanStack Query data layer

Connect the web application to the real expenses API.

Organize the feature as:

```text
apps/web/src/features/expenses/
  api.ts
  queries.ts
  mutations.ts
  components/
```

Practice:

- Query keys
- Query functions
- Mutations
- Cache invalidation
- Optimistic updates
- Pagination
- Prefetching detail pages
- Loading, error, empty, and success states

## Stage 6: Testing foundations

Start testing as soon as the first API route and UI feature exist. Every feature should be tested at the lowest useful level and at least once through the real user flow.

### Frontend testing types

Learn these in order:

1. **Static checks** — TypeScript catches invalid props, API shapes, route params, and query data assumptions.
2. **Unit tests** — Test pure functions such as currency formatting, date ranges, budget calculations, validators, and query-key builders.
3. **Component tests** — Render a button, form, table, empty state, or error state and verify what the user sees and can interact with.
4. **Integration tests** — Test a feature made of multiple components, such as submitting an expense form and showing the new expense in the list.
5. **Router tests** — Verify navigation, route parameters, search filters, redirects, pending states, and not-found states.
6. **Query and mutation tests** — Verify loading, success, API errors, retries, invalidation, optimistic updates, and rollback behavior.
7. **Accessibility tests** — Check keyboard navigation, labels, focus behavior, semantic HTML, color contrast, and screen-reader-friendly errors.
8. **End-to-end tests** — Use a real browser to sign in, create an expense, filter it, open its detail page, edit it, and delete it.
9. **Visual regression tests** — Compare important screens such as the dashboard, expense form, and error states when visual consistency matters.

### Backend testing types

Learn these in order:

1. **Unit tests** — Test pure business logic, validation, authorization decisions, parsing, calculations, and report helpers.
2. **Handler tests** — Call Hono routes without starting a real server and verify status codes, response bodies, headers, and errors.
3. **Middleware tests** — Test authentication, authorization, logging, CORS, rate limiting, and error handling.
4. **Database integration tests** — Run real SQL and Drizzle queries against a test database and verify constraints, relations, joins, migrations, and transactions.
5. **API integration tests** — Exercise the Hono app with a realistic request flow from validation through database access.
6. **Contract tests** — Confirm that the API response shape expected by the TanStack Query client matches what the server returns.
7. **End-to-end tests** — Verify the complete browser-to-API-to-database path.
8. **Security tests** — Confirm that users cannot access another user's expenses, bypass validation, upload unsafe files, or perform unauthorized mutations.
9. **Failure and resilience tests** — Test timeouts, database failures, duplicate submissions, retries, malformed input, and partial failures.
10. **Performance tests** — Measure slow queries, report endpoints, pagination, concurrent requests, and upload behavior after the functional tests are reliable.

### Testing tools to learn

Choose tools that fit the current stack rather than adding every possible tool at once:

- **Vitest** for TypeScript unit and integration tests.
- **Testing Library** for React component and user-interaction tests.
- **MSW** for mocking API requests in frontend tests without coupling tests to implementation details.
- **Playwright** for browser end-to-end and accessibility checks.
- **Hono's app request testing pattern** for testing routes without needing a running server.
- **A dedicated test database** for Drizzle and SQL integration tests.
- **Testcontainers or a disposable PostgreSQL instance** when local database fidelity matters.

### Testing workflow for every feature

For each new feature, write tests in this order:

```text
Pure business rule
→ API validation and handler
→ Database query
→ React component behavior
→ TanStack Query state transitions
→ Browser end-to-end flow
```

Example for adding an expense:

```text
Unit: amount must be positive
Handler: invalid input returns 400
Database: expense is saved with the correct user and category
Component: form displays validation errors
Query: list invalidates after a successful mutation
E2E: user submits the form and sees the expense in the list
```

### Testing milestones

- After the health endpoint: test the response and failure status.
- After expense CRUD: add handler, validation, database, and API integration tests.
- After the first form: add component and user-interaction tests.
- After filters: add router search-parameter tests and query tests.
- After authentication: add authorization and cross-user security tests.
- After uploads: add file validation, storage failure, and signed-URL tests.
- Before deployment: run the complete end-to-end, accessibility, and production-like checks.

## Stage 7: Supabase authentication

Add authentication only after expense CRUD works locally.

Learn:

- Sign up and sign in
- Session persistence
- Logout
- Protected routes
- Passing authenticated requests to Hono
- User-specific queries
- Row-level security

The server must determine the current user from the session. The browser must not be allowed to choose which user's expenses it reads or changes.

## Stage 8: Budgets and reporting

Use the project to deepen SQL and Query knowledge.

Add:

- Monthly budgets
- Category budgets
- Budget progress
- Spending trends
- Monthly and category reports

Implement at least one report in raw SQL and one using Drizzle, then compare readability and generated SQL.

## Stage 9: Supabase Storage and S3 concepts

Add receipt uploads after authentication exists.

Flow:

```text
Select receipt → validate file → upload to private bucket
→ save storage path in database → generate signed URL
```

Learn:

- Multipart form data
- File validation
- Private buckets
- Signed URLs
- File deletion
- Upload progress
- Supabase's S3-compatible storage concepts

## Stage 10: Realtime and WebSockets

Add realtime only after the normal HTTP flow is reliable.

Start with one feature: when an expense is created in another browser tab, update the current expense list.

Compare:

- Hono WebSocket server that you control
- Supabase Realtime that is managed for you

Learn connection lifecycle, authentication, reconnection, broadcasting, stale connections, and optimistic versus server-confirmed updates.

## Stage 11: Background work and production concerns

Add one asynchronous workflow, such as CSV import or monthly report generation.

Learn:

- Jobs and workers
- Retries
- Idempotency
- Scheduled work
- Progress tracking
- Testing API routes and database queries
- Deployment and environment configuration
- Test coverage thresholds and CI checks

## Final feature sequence

1. Health endpoint
2. Router-based dashboard
3. Expense CRUD API
4. Raw SQL database
5. Drizzle schema and migrations
6. TanStack Query integration
7. First unit, handler, component, and database tests
8. URL filters and pagination
9. Authentication
10. User-owned expenses and security tests
11. Categories and budgets
12. SQL reports
13. Receipt uploads and file tests
14. Browser end-to-end and accessibility tests
15. CSV import
16. WebSocket or Supabase Realtime updates
17. Background jobs
18. Performance, resilience, and deployment checks

## Repeat this learning loop

For every feature, follow the full path:

```text
Database model
→ SQL query
→ Drizzle query
→ Hono route
→ TanStack Query hook
→ TanStack Router page
→ loading/error/empty states
→ test
```

This keeps the project educational while still producing a useful expense tracker.
