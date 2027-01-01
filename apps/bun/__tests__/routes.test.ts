import { afterEach, beforeEach, describe, expect, test } from "bun:test";
import { Database } from "bun:sqlite";
import { startApi } from "../src/app";
import { createCategory } from "@expensetracker/db";
import schema from "@expensetracker/db/schema.sql" with { type: "text" };

const jsonHeaders = { "content-type": "application/json" };

type ValidationErrorBody = {
	error: { fieldErrors: Record<string, string[]> };
};

let db: Database;
let server: ReturnType<typeof startApi>;

function request(path: string, options?: RequestInit) {
	return fetch(new URL(path, server.url), options);
}

beforeEach(() => {
	db = new Database(":memory:");
	db.run(schema);
	server = startApi(db, 0);
});

afterEach(() => {
	server.stop(true);
	db.close();
});

describe("API routes", () => {
	test("GET /api/health returns health data and security headers", async () => {
		const response = await request("/api/health");

		expect(response.status).toBe(200);
		expect(response.headers.get("x-content-type-options")).toBe("nosniff");
		expect(response.headers.get("x-frame-options")).toBe("SAMEORIGIN");
		expect(response.headers.get("referrer-policy")).toBe("no-referrer");
		expect(response.headers.get("cross-origin-resource-policy")).toBe("same-origin");
		expect(response.headers.get("strict-transport-security")).toBe("max-age=15552000; includeSubDomains");
		expect(await response.json()).toEqual({ status: "healthy" });
	});

	test("GET /api/expenses rejects invalid pagination", async () => {
		const response = await request("/api/expenses?page=0&limit=101");
		const body = (await response.json()) as ValidationErrorBody;

		expect(response.status).toBe(400);
		expect(body.error.fieldErrors.page).toBeDefined();
		expect(body.error.fieldErrors.limit).toBeDefined();
	});

	test("POST /api/expenses requires JSON content", async () => {
		const response = await request("/api/expenses", {
			method: "POST",
			body: "amount=1000",
			headers: { "content-type": "application/x-www-form-urlencoded" },
		});

		expect(response.status).toBe(415);
		expect(await response.json()).toEqual({ error: "content-type must be application/json" });
	});

	test("POST /api/expenses rejects malformed JSON", async () => {
		const response = await request("/api/expenses", {
			method: "POST",
			body: "{",
			headers: jsonHeaders,
		});

		expect(response.status).toBe(400);
		expect(await response.json()).toEqual({ error: "request body must be valid JSON" });
	});


	test("POST /api/expenses rejects an oversized request body", async () => {
		const response = await request("/api/expenses", {
			method: "POST",
			body: JSON.stringify({ description: "a".repeat(16 * 1024) }),
			headers: jsonHeaders,
		});

		expect(response.status).toBe(413);
		expect(await response.json()).toEqual({ error: "request body is too large" });
	});

	test("POST and GET /api/expenses persist and return an expense", async () => {
		const category = createCategory(db, "Food");
		const createResponse = await request("/api/expenses", {
			method: "POST",
			body: JSON.stringify({
				amount: 38500,
				description: "Weekly groceries",
				spentAt: "2026-09-04",
				categoryId: category.id,
			}),
			headers: jsonHeaders,
		});

		expect(createResponse.status).toBe(201);
		expect(await createResponse.json()).toMatchObject({
			data: {
				amount: 38500,
				currency: "NGN",
				description: "Weekly groceries",
				categoryId: category.id,
			},
		});

		const listResponse = await request("/api/expenses?page=1&limit=10");
		const listBody = (await listResponse.json()) as { data: Array<{ description: string }> };

		expect(listResponse.status).toBe(200);
		expect(listBody.data).toHaveLength(1);
		expect(listBody.data[0]?.description).toBe("Weekly groceries");
	});

	test("POST /api/categories returns 409 for a duplicate name", async () => {
		createCategory(db, "Transport");
		const response = await request("/api/categories", {
			method: "POST",
			body: JSON.stringify({ name: "Transport" }),
			headers: jsonHeaders,
		});

		expect(response.status).toBe(409);
		expect(await response.json()).toEqual({ error: "Category already exists" });
	});

	// Detail CRUD is unfinished. A 501 response is not the desired feature contract.

	test("unknown routes return a JSON 404 response", async () => {
		const response = await request("/api/unknown");

		expect(response.status).toBe(404);
		expect(await response.json()).toEqual({ error: "not found" });
	});
});
