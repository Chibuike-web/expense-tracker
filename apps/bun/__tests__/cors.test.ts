import { afterEach, beforeEach, expect, test } from "bun:test";
import { Database } from "bun:sqlite";
import schema from "@expensetracker/db/schema.sql" with { type: "text" };
import { startApi } from "../src/app";

const origin = "https://ledgerly.example";
let db: Database;
let server: ReturnType<typeof startApi>;

beforeEach(() => {
	db = new Database(":memory:");
	db.run(schema);
	server = startApi(db, 0, origin);
});

afterEach(() => {
	server.stop(true);
	db.close();
});

test("configured frontend can read the API directly", async () => {
	const response = await fetch(new URL("/api/health", server.url), { headers: { Origin: origin } });
	expect(response.status).toBe(200);
	expect(response.headers.get("access-control-allow-origin")).toBe(origin);
	expect(response.headers.get("vary")).toContain("Origin");
	expect(await response.json()).toEqual({ status: "healthy" });
});

test("browser preflight permits JSON requests from the configured frontend", async () => {
	const response = await fetch(new URL("/api/categories", server.url), {
		method: "OPTIONS",
		headers: { Origin: origin, "Access-Control-Request-Method": "POST", "Access-Control-Request-Headers": "content-type" },
	});
	expect(response.status).toBe(204);
	expect(response.headers.get("access-control-allow-origin")).toBe(origin);
	expect(response.headers.get("access-control-allow-methods")).toContain("POST");
	expect(response.headers.get("access-control-allow-headers")?.toLowerCase()).toContain("content-type");
});

test("configured frontend can create a category and read it back", async () => {
	const url = new URL("/api/categories", server.url);
	const response = await fetch(url, {
		method: "POST",
		headers: { Origin: origin, "Content-Type": "application/json" },
		body: JSON.stringify({ name: "Travel" }),
	});
	expect(response.status).toBe(201);
	expect(response.headers.get("access-control-allow-origin")).toBe(origin);
	const list = await fetch(url, { headers: { Origin: origin } });
	expect(await list.json()).toMatchObject({ data: [{ name: "Travel" }] });
});

test("an unapproved origin cannot preflight or write", async () => {
	const url = new URL("/api/categories", server.url);
	const headers = { Origin: "https://other.example" };
	const preflight = await fetch(url, { method: "OPTIONS", headers });
	expect(preflight.status).toBe(403);
	expect(preflight.headers.get("access-control-allow-origin")).toBeNull();
	const response = await fetch(url, {
		method: "POST",
		headers: { ...headers, "Content-Type": "application/json" },
		body: JSON.stringify({ name: "Blocked" }),
	});
	expect(response.status).toBe(403);
	expect(await (await fetch(url)).json()).toEqual({ data: [] });
});
