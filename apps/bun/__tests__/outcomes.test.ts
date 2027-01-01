import { afterEach, beforeEach, describe, expect, test } from "bun:test";
import { Database } from "bun:sqlite";
import { startApi } from "../src/app";
import schema from "@expensetracker/db/schema.sql" with { type: "text" };

let db: Database;
let server: ReturnType<typeof startApi>;

function request(path: string, options?: RequestInit) {
	return fetch(new URL(path, server.url), options);
}

beforeEach(() => {
	db = new Database(":memory:");
	db.run(schema);
	// Explicit, nonsequential IDs keep fixtures independent of creation helpers.
	db.run("INSERT INTO categories (id, name) VALUES (11, 'Food'), (42, 'Transport')");
	db.run(`INSERT INTO expenses (id, amount, description, spent_at, category_id)
		VALUES (90, 200, 'Existing expense', '2026-09-01', 42)`);
	server = startApi(db, 0);
});

afterEach(() => {
	server.stop(true);
	db.close();
});

const validExpense = {
	amount: 38500,
	currency: "NGN",
	description: "Groceries",
	spentAt: "2026-09-10",
	categoryId: 11,
};

function expenses() {
	return db.query("SELECT * FROM expenses ORDER BY id").all();
}

function post(body: unknown) {
	return request("/api/expenses", {
		method: "POST",
		headers: { "content-type": "application/json; charset=utf-8" },
		body: JSON.stringify(body),
	});
}

describe("expense creation outcomes", () => {
	test("saves exactly one expense with the submitted values and preserves existing records", async () => {
		const before = expenses();
		const response = await post(validExpense);
		expect(response.status).toBe(201);
		const { data } = await response.json();
		expect(Number.isInteger(data.id)).toBe(true);
		expect(data.id).not.toBe(90);
		expect(data).toMatchObject(validExpense);
		expect(expenses()).toHaveLength(2);
		expect(db.query("SELECT * FROM expenses WHERE id = 90").all()).toEqual(before);
		expect(db.query("SELECT amount, currency, description, spent_at, category_id FROM expenses WHERE id = ?").get(data.id))
			.toEqual({ amount: 38500, currency: "NGN", description: "Groceries", spent_at: "2026-09-10", category_id: 11 });
	});

	for (const [field, value] of [
		["amount", 0], ["amount", -1], ["amount", 1.5], ["amount", "100"],
		["currency", "ngn"], ["description", "   "], ["description", "a".repeat(501)],
		["spentAt", "not-a-date"], ["categoryId", 0],
	] as const) {
		test(`rejects invalid ${field}=${String(value).slice(0, 24)} without altering the ledger`, async () => {
			const before = expenses();
			const response = await post({ ...validExpense, [field]: value });
			expect(response.status).toBe(400);
			const body = await response.json();
			expect(body.error.fieldErrors[field].length).toBeGreaterThan(0);
			expect(expenses()).toEqual(before);
		});
	}

	test("rejects an impossible calendar date instead of saving February 30", async () => {
		const before = expenses();
		const response = await post({ ...validExpense, spentAt: "2026-02-30" });
		// Check side effects first so a wrong status cannot hide an unwanted write.
		expect(expenses()).toEqual(before);
		expect(response.status).toBe(400);
	});

	test("accepts a real leap day and a one-kobo expense", async () => {
		const response = await post({ ...validExpense, amount: 1, spentAt: "2028-02-29" });
		expect(response.status).toBe(201);
		expect(db.query("SELECT amount, spent_at FROM expenses WHERE category_id = 11").get())
			.toEqual({ amount: 1, spent_at: "2028-02-29" });
	});

	test("rejects an unknown category as client input without changing existing expenses", async () => {
		const before = expenses();
		const response = await post({ ...validExpense, categoryId: 999 });
		expect(expenses()).toEqual(before);
		expect(response.status).toBe(400);
		expect(await response.json()).toEqual({ error: "category does not exist" });
	});

	test("accepts exactly 16 KiB and rejects one byte more without inserting another row", async () => {
		const json = JSON.stringify(validExpense);
		const exact = json + " ".repeat(16384 - new TextEncoder().encode(json).length);
		const requestBody = (body: string) => request("/api/expenses", {
			method: "POST", headers: { "content-type": "application/json" }, body,
		});
		expect((await requestBody(exact)).status).toBe(201);
		const before = expenses();
		expect((await requestBody(exact + " ")).status).toBe(413);
		expect(expenses()).toEqual(before);
	});

	test("measures the body limit in bytes for Unicode input", async () => {
		const body = JSON.stringify({ ...validExpense, note: "界".repeat(5500) });
		expect(body.length).toBeLessThan(16384);
		expect(new TextEncoder().encode(body).length).toBeGreaterThan(16384);
		const before = expenses();
		const response = await request("/api/expenses", {
			method: "POST", headers: { "content-type": "application/json" }, body,
		});
		expect(response.status).toBe(413);
		expect(expenses()).toEqual(before);
	});
});

test("filtered pages contain every matching expense once and exclude other categories", async () => {
	db.run(`INSERT INTO expenses (id, amount, description, spent_at, category_id) VALUES
		(101, 10, 'First', '2026-09-08', 11),
		(103, 20, 'Second', '2026-09-09', 11),
		(105, 30, 'Third', '2026-09-10', 11),
		(107, 40, 'Fourth', '2026-09-11', 11),
		(109, 50, 'Other category', '2026-09-12', 42)`);
	const before = expenses();
	const pages: number[][] = [];
	for (const page of [1, 2, 3]) {
		const response = await request(`/api/expenses?category=Food&page=${page}&limit=2`);
		expect(response.status).toBe(200);
		const body = await response.json();
		expect(body.page).toBe(page);
		expect(body.limit).toBe(2);
		pages.push(body.data.map((expense: { id: number }) => expense.id));
	}
	expect(pages).toEqual([[107, 105], [103, 101], []]);
	expect(expenses()).toEqual(before);
});

test("duplicate category creation preserves the original category and its expenses", async () => {
	const before = expenses();
	const categories = db.query("SELECT * FROM categories ORDER BY id").all();
	const response = await request("/api/categories", {
		method: "POST", headers: { "content-type": "application/json" },
		body: JSON.stringify({ name: " Food " }),
	});
	expect(response.status).toBe(409);
	expect(db.query("SELECT * FROM categories ORDER BY id").all()).toEqual(categories);
	expect(expenses()).toEqual(before);
});
