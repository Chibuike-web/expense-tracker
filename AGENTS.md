# Expense Tracker Agent Instructions

## Project goal

This repository is a learning-focused full-stack expense tracker. Changes should help build a clear understanding of the stack instead of hiding important behavior behind unnecessary abstractions.

## Current structure

- `apps/web`: React, Vite, TanStack Router, TanStack Query, and StyleX.
- `apps/hono`: Hono API server (port 7000), the one the web app uses.
- `apps/bun`: plain `Bun.serve` API server (port 7001), kept for comparison.
- `packages/db`: SQLite client, raw SQL queries, and Zod request schemas shared by both servers.
- `packages/ui`: shared UI components.
- `LEARNING_PLAN.md`: staged learning roadmap and feature sequence.

## Development rules

- Keep web, API, database, and shared UI responsibilities separate.
- Prefer small, understandable changes that explain the underlying concept.
- Learn and write the SQL query before replacing it with a Drizzle query.
- Validate request data at the API boundary.
- Never trust a user ID supplied by the browser; derive identity from the authenticated server session.
- Every new data feature should include loading, error, empty, and success states.
- Use TanStack Router for navigation, route params, and URL search state.
- Use TanStack Query for server state, caching, mutations, and invalidation.
- Keep secrets in environment variables and never commit credentials.

## Animation rule

Animations must use CSS animations or CSS transitions by default. Do not add a JavaScript animation library for an effect that CSS can handle.

JavaScript-driven animation is allowed only when CSS cannot reasonably provide the required behavior, such as physics-based interaction, scroll-linked animation that needs runtime measurement, canvas/WebGL rendering, or a third-party component whose animation contract requires JavaScript. When using JavaScript animation, document why CSS was insufficient in the relevant code or pull request.

Animations should be restrained, respect `prefers-reduced-motion`, and improve feedback or hierarchy rather than decorate the interface.

## UI discussion rule

Whenever discussing, planning, reviewing, or proposing a user interface, use ASCII art to make the idea visual. Include a concise ASCII wireframe or mockup showing the intended layout, component hierarchy, and important interaction states before implementation. Use ASCII art throughout the discussion when it makes a UI change easier to understand, and keep it synchronized with later design decisions.

## Testing rules

- Derive expected results from the feature's intended behavior and documented contract before reading implementation details. Tests should detect incorrect code, not reproduce it.
- Assert observable outcomes: response status and useful data, persisted changes, and absence of unintended changes. A success response alone does not prove a write succeeded; an error alone does not prove nothing was written.
- Use independent fixtures and explicit expected values. Do not import production limits or calculate expectations with the same helper being tested.
- Exercise one invalid field at a time with otherwise valid input. Include boundaries, empty results, missing records, competing records, and multi-page filtered results where relevant.
- Keep the database and application real in integration tests. Mock only dependencies outside the boundary being tested, and explain why each mock is necessary.
- Give each test isolated state and guaranteed cleanup, including when assertions fail.
- Do not encode unfinished behavior as a permanent success requirement. Track missing features explicitly. Never weaken assertions, skip a regression, or change expectations merely to make existing code pass.
- When a test exposes a bug, report the intended and actual outcomes. Fix it when in scope; otherwise leave the failure visible and explain it. Distinguish application/DB tests from real network and browser coverage.

## Verification

For code changes, run the narrowest useful check first, then expand when needed:

```text
bun run --cwd apps/web typecheck
bun run --cwd apps/web build
bun run lint
```

Do not modify unrelated existing changes in the working tree.
