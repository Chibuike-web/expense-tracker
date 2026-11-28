# Bugs surfaced by tests

BUG-001 and BUG-002 were recorded on 2026-09-10 and reproduced by the Hono application tests using isolated, real SQLite databases. Both are now fixed. BUG-003 onward were recorded on 2026-09-24 during a backend review (see [Backend review](#backend-review-2026-09-24)). The plain Bun server has not been verified by these tests.

## BUG-001: Impossible calendar dates are saved

Status: Fixed on 2026-09-10

- Endpoint: `POST /api/expenses`
- Trigger: Submit an otherwise valid expense with `spentAt: "2026-02-30"` and an existing category.
- Expected: Return `400` and leave the ledger unchanged because February 30 does not exist.
- Actual before the fix: The API accepted the request and inserted an expense with that impossible date. The regression found the extra database row.
- Impact: Invalid dates can enter the ledger and undermine date-based filtering and reporting.
- Cause: The shared date validator trusted `Date.parse`. JavaScript can normalize an impossible date instead of rejecting it.
- Relevant code: `packages/db/src/schema/expense-schema.ts`, `dateString`.
- Regression: `apps/hono/__tests__/outcomes.test.ts`, `rejects an impossible calendar date instead of saving February 30`.
- Fix: The validator now requires `YYYY-MM-DD`, constructs a UTC date, and compares the resulting year, month, and day with the submitted parts. The regression also confirms that `2028-02-29` remains valid.

## BUG-002: An unknown category is reported as a server failure

Status: Fixed on 2026-09-10

- Endpoint: `POST /api/expenses`
- Trigger: Submit an otherwise valid expense with `categoryId: 999` when that category does not exist.
- Expected: Return `400` with `{ "error": "category does not exist" }` and leave existing expenses unchanged.
- Actual before the fix: SQLite rejected the insert with a foreign-key constraint error, and the API returned `500`. No expense was inserted.
- Impact: Clients receive a server-failure response for an invalid category selection instead of an actionable input error.
- Cause: Positive category IDs pass request validation without an existence check. The expense creation handler mapped the resulting database error to its generic `500` response.
- Relevant code: `apps/hono/src/app.ts`, expense creation error handling.
- Regression: `apps/hono/__tests__/outcomes.test.ts`, `rejects an unknown category as client input without changing existing expenses`.
- Fix: Both the Hono and plain Bun handlers map the foreign-key error to `400`, while other database failures still return `500`.

## Reproduce

Run from the repository root:

```sh
bun test apps/hono/__tests__/outcomes.test.ts
```

Or run all backend tests:

```sh
bun test packages/db apps/hono
```

Before the fixes, the full backend result was **43 passed, 2 failed**. Tests use in-memory databases and do not modify the development ledger.

Keep the regression tests active. After future changes, rerun them and update the bug status with the verified result; do not change expectations merely to match faulty behavior.

---

## Backend review (2026-09-24)

Scope: everything in `apps/hono`, `apps/bun` and `packages/db` (both servers, queries, schema, validation, build) plus how `apps/web` connects to it. At the time of the review, the 45 backend tests passed and `tsc --noEmit` was clean. Each bug below was reproduced, either through the Hono app with an in-memory SQLite database or by running the build output. None of them is covered by a regression test yet. Add a failing test before fixing each one.

Severity: **High** means it breaks a real flow or corrupts data. **Medium** means wrong results in a normal situation. **Low** means an edge case or a surprising behaviour.

### BUG-003: The production build crashes on startup

Status: Open · Severity: High

- Trigger: `bun run --cwd apps/hono build`, then `bun apps/hono/dist/index.js`.
- Expected: The server starts on port 7000.
- Actual: `ENOENT: no such file or directory, open '.../apps/hono/dist/schema.sql'`.
- Cause: `initDatabase` reads `schema.sql` relative to `import.meta.dir`. After bundling, that directory is `dist/`, and the bundler does not copy `.sql` files. It only works in dev because `import.meta.dir` is still `packages/db/src/` there.
- Relevant code: `packages/db/src/client.ts`.
- Fix options: import the SQL as text (`import schema from "./schema.sql" with { type: "text" }`) so the bundler inlines it, or copy the file in the build script.

### BUG-004: Category names are case-sensitive, so duplicates and filter misses slip through

Status: Open · Severity: Medium

- Trigger: With `Food` already present, `POST /api/categories` with `{ "name": "food" }`, then with `{ "name": "FOOD " }`.
- Expected: `409 Category already exists` both times. `GET /api/expenses?category=food` should return the Food expenses.
- Actual: Both requests return `201`, leaving three categories (`Food`, `food`, `FOOD`). `?category=food` returns `[]` while `?category=Food` returns the rows. `GET /api/categories` also sorts in byte order, so every uppercase name comes before every lowercase one.
- Cause: `categories.name` uses SQLite's default `BINARY` collation for `UNIQUE`, `=` and `ORDER BY`.
- Relevant code: `packages/db/src/schema.sql`, `listExpenses` in `packages/db/src/queries.ts`.
- Fix: `name TEXT NOT NULL COLLATE NOCASE UNIQUE`. The existing `data/expense-tracker.sqlite` will not pick this up, because `CREATE TABLE IF NOT EXISTS` never changes an existing table. That is a good first reason to learn migrations.

### BUG-005: Category totals add different currencies together

Status: Open (not reachable over HTTP yet) · Severity: Medium

- Trigger: `getCategorySummary` over one category holding `100000 NGN` (₦1,000) and `5000 USD` ($50).
- Expected: Separate totals per currency, or a documented rule that one ledger has one currency.
- Actual: `totalAmount: 105000`, a number that means nothing in either currency.
- Cause: The API accepts any three-letter `currency` for each expense, but the summary does `SUM(amount)` across all of them.
- Relevant code: `getCategorySummary` in `packages/db/src/queries.ts`, `currencySchema` in `packages/db/src/schema/expense-schema.ts`.
- Fix: Decide on a rule. The simplest is to allow only NGN for now (`z.literal("NGN")`). The fuller fix is `GROUP BY categories.id, expenses.currency`. Make that decision before any dashboard total is built on this query.

### BUG-006: No upper limit on `amount`, so totals silently lose precision

Status: Open · Severity: Medium

- Trigger: Two valid `POST /api/expenses` requests with `amount: 9007199254740991` (`Number.MAX_SAFE_INTEGER`), then `getCategorySummary`.
- Expected: Either the request is rejected with `400`, or the total is exact.
- Actual: Both requests return `201`. The summary total came back as `18014398509482096`, but the exact sum was `18014398509482097`. SQLite stores it correctly, but JavaScript numbers can't represent it.
- Cause: `amount: z.number().int().positive()` has no maximum.
- Fix: Add a sensible `.max()` (for example `100_000_000_000` kobo, which is ₦1bn) and a matching `CHECK (amount <= …)` in SQL.

### BUG-007: Timestamps are stored without a timezone, so browsers read them as local time

Status: Open · Severity: Medium

- Trigger: Create any expense. `createdAt` comes back as `"2026-09-24 09:56:54"` (UTC, from SQLite `CURRENT_TIMESTAMP`).
- Expected: The client can tell the value is UTC.
- Actual: With `TZ=Africa/Lagos`, `new Date("2026-09-24 09:56:54")` gives `08:56:54Z`, which is one hour off. It isn't visible on this dev machine because the machine runs in UTC.
- Cause: SQLite's `CURRENT_TIMESTAMP` format has no `Z` or offset, and JavaScript treats timestamps without an offset as local time.
- Relevant code: `created_at` and `updated_at` defaults, plus the trigger, in `packages/db/src/schema.sql`.
- Fix: Store ISO-8601 UTC, for example `DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))`, in the defaults and in the trigger.

### BUG-008: Implausible expense dates are accepted

Status: Open · Severity: Low

- Trigger: `POST /api/expenses` with `spentAt: "0100-01-01"` or `"9999-12-31"`.
- Expected: `400`, because neither is a plausible date for a personal expense.
- Actual: `201` for both. `9999-12-31` then always sorts to the top of the list and becomes `lastSpentAt`.
- Fix: Put bounds on `dateString`, for example from 2000-01-01 to one year in the future.

### BUG-009: Wrong HTTP method returns 404 instead of 405

Status: Open · Severity: Low

- Trigger: `PUT /api/expenses`.
- Expected: `405 Method Not Allowed` with an `Allow: GET, POST` header.
- Actual: `404 {"error":"not found"}`, as if the URL didn't exist. The plain Bun server behaves the same way through its `fetch` fallback.

### Missing features (tracked, not bugs)

These are unfinished contract items from `LEARNING_PLAN.md` Stage 2, recorded so the unfinished state stays visible:

- `GET`, `PATCH` and `DELETE /api/expenses/:id` all return `501`. `getExpense` and `deleteExpense` already exist and are tested, but nothing routes to them. `updateExpenseSchema` exists but has no query.
- `GET /api/expenses` returns no total count and no `hasNextPage`, so a client can't tell when it has reached the last page.
- `listExpenses` supports `categoryId`, but the HTTP query schema only exposes `category` (by name).
- `getCategorySummary` has no route.
- `src/db/seed.ts` is empty.
- `apps/web` does not call the API yet (the Vite proxy for `/api` is the only connection).

### Code-health issues (not wrong output today)

- **Errors are classified by matching message strings.** Handlers check `error.message.includes("FOREIGN KEY constraint failed")`, and `createCategory` looks for `"UNIQUE constraint failed: categories.name"`. `bun:sqlite` errors carry a stable `code` (`SQLITE_CONSTRAINT_FOREIGNKEY`, `SQLITE_CONSTRAINT_UNIQUE`), which is safer to branch on. `createCategory` also rethrows a new `Error` whose message the route compares with `===`, which ties the two layers together through a string.
- **POST and GET return different shapes.** `POST /api/expenses` returns no `categoryName` and an empty `message: ""`, while the list rows include `categoryName`. Pick one `Expense` shape. Here `createExpense` would re-select through the join.
- **The plain Bun server is a full second copy of every handler, and it's untested.** Every fix has to be made twice (BUG-002 already was). Its body limit is also not a real limit: it calls `request.text()` on the whole body before checking the size, and it measures re-encoded text rather than the raw bytes. Consider keeping it only as a small learning comparison, or deleting it.
- **Build and tool output are not gitignored.** `apps/*/dist/` and `.turbo/` show up as untracked.
- **The port and database path are hard-coded (7000 / `data/expense-tracker.sqlite`).** There's no `.env` support, even though Stage 2 of the plan calls for environment variables.
- **The summary order isn't deterministic.** `ORDER BY totalAmount DESC` has no tie-breaker, so categories with equal totals, including every empty one, can come back in any order. Add `, categories.name ASC`.
- **The three `listExpenses` queries repeat the same SELECT and JOIN.** When the column list changes, all three copies have to change.
