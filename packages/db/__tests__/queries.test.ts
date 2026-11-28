import { afterEach, beforeEach, describe, expect, test } from "bun:test";
import { Database } from "bun:sqlite";
import {
	createCategory,
	createExpense,
	deleteExpense,
	getExpense,
	getCategorySummary,
	listCategories,
	listExpenses,
} from "../src/queries";

const schema = await Bun.file(`${import.meta.dir}/../src/schema.sql`).text();

const databases: Database[] = [];
afterEach(() => {
	for (const db of databases.splice(0)) db.close();
});

function createTestDatabase({ withCategories = true } = {}) {
	const db = new Database(":memory:");
	databases.push(db);
	db.run(schema);

	if (withCategories) {
		db.run(`
			INSERT INTO categories (name)
			VALUES
				('Transport'),
				('Food'),
				('Utilities');
		`);
	}

	return db;
}

describe("listCategories", () => {
	test("returns all categories ordered by name", () => {
		const db = createTestDatabase();
		const result = listCategories(db);

		expect(result).toEqual([
			{
				id: 2,
				name: "Food",
				createdAt: expect.any(String),
			},
			{
				id: 1,
				name: "Transport",
				createdAt: expect.any(String),
			},
			{
				id: 3,
				name: "Utilities",
				createdAt: expect.any(String),
			},
		]);

	});

	test("returns [] when empty", () => {
		const db = createTestDatabase({ withCategories: false });
		const result = listCategories(db);

		expect(result).toEqual([]);

	});
});

describe("createCategory", () => {
	test("rejects duplicate category name", () => {
		const db = createTestDatabase();

		expect(() => createCategory(db, "Transport")).toThrow("Category already exists");

	});

	test("rejects empty category name", () => {
		const db = createTestDatabase();

		expect(() => createCategory(db, "")).toThrow("Category name is required");

	});

	test("creates and returns a category", () => {
		const db = createTestDatabase();
		const result = createCategory(db, "Entertainment");

		expect(result).toMatchObject({
			name: "Entertainment",
			id: expect.any(Number),
			createdAt: expect.any(String),
		});

	});
});

describe("createExpense", () => {
	test("creates an expense with the supplied values", () => {
		const db = createTestDatabase();
		const result = createExpense(db, {
			amount: 300,
			currency: "USD",
			description: "I like spending",
			categoryId: 1,
			spentAt: "2026-08-01",
		});

		expect(result).toMatchObject({
			id: 1,
			amount: 300,
			currency: "USD",
			description: "I like spending",
			categoryId: 1,
			spentAt: "2026-08-01",
			createdAt: expect.any(String),
			updatedAt: expect.any(String),
		});

	});

	test("defaults currency to NGN", () => {
		const db = createTestDatabase();
		const result = createExpense(db, {
			amount: 300,
			description: "I like spending",
			categoryId: 1,
			spentAt: "2026-08-01",
		});

		expect(result.currency).toBe("NGN");

	});

	test("rejects an unknown category ID", () => {
		const db = createTestDatabase();

		expect(() =>
			createExpense(db, {
				amount: 300,
				description: "Unknown category",
				categoryId: 999,
				spentAt: "2026-08-01",
			}),
		).toThrow();

	});

	test("rejects an amount less than or equal to zero", () => {
		const db = createTestDatabase();

		expect(() =>
			createExpense(db, {
				amount: 0,
				description: "Invalid amount",
				categoryId: 1,
				spentAt: "2026-08-01",
			}),
		).toThrow();

	});

	test("returns the generated expense ID and timestamps", () => {
		const db = createTestDatabase();
		const result = createExpense(db, {
			amount: 500,
			description: "Timestamp test",
			categoryId: 1,
			spentAt: "2026-08-03",
		});

		expect(result.id).toBe(1);
		expect(result.createdAt).toEqual(expect.any(String));
		expect(result.updatedAt).toEqual(expect.any(String));

	});
});

describe("listExpenses", () => {
	let db: Database;
	beforeEach(() => {
	db = createTestDatabase({ withCategories: false });
	db.run(`
		INSERT INTO categories (id, name)
		VALUES
			(1, 'Transport'),
			(2, 'Food');
	`);
	db.run(
		`INSERT INTO expenses
	(amount, currency, description, spent_at, category_id)
VALUES
	(150000, 'NGN', 'Fuel', '2026-08-01', 1),
	(80000, 'NGN', 'Lunch', '2026-08-02', 2),
	(50000, 'NGN', 'Bus fare', '2026-08-03', 1);
		`,
	);
	});
	test("returns all expenses ordered by spent date", () => {
		const result = listExpenses(db);

		expect(result).toMatchObject([
			{
				id: 3,
				amount: 50000,
				description: "Bus fare",
				spentAt: "2026-08-03",
				categoryId: 1,
				categoryName: "Transport",
			},
			{
				id: 2,
				amount: 80000,
				description: "Lunch",
				spentAt: "2026-08-02",
				categoryId: 2,
				categoryName: "Food",
			},
			{
				id: 1,
				amount: 150000,
				description: "Fuel",
				spentAt: "2026-08-01",
				categoryId: 1,
				categoryName: "Transport",
			},
		]);
	});

	test("filters expenses by category ID", () => {
		const result = listExpenses(db, { categoryId: 1 });

		expect(result).toMatchObject([
			{ id: 3, categoryId: 1, categoryName: "Transport" },
			{ id: 1, categoryId: 1, categoryName: "Transport" },
		]);
	});

	test("filters expenses by category name", () => {
		const result = listExpenses(db, { category: "Food" });

		expect(result).toMatchObject([{ id: 2, categoryId: 2, categoryName: "Food" }]);
	});

	test("respects limit and offset", () => {
		const result = listExpenses(db, { limit: 2, offset: 1 });

		expect(result).toMatchObject([
			{ id: 2, spentAt: "2026-08-02" },
			{ id: 1, spentAt: "2026-08-01" },
		]);
	});

	test("returns [] when no expenses match", () => {
		const result = listExpenses(db, { category: "Healthcare" });

		expect(result).toEqual([]);
	});
});

describe("expense lookup and deletion outcomes", () => {
	function ledger() {
		const db = createTestDatabase();
		db.run(`INSERT INTO expenses (id, amount, description, spent_at, category_id)
			VALUES (17, 200, 'Bus', '2026-09-01', 1),
			       (83, 700, 'Lunch', '2026-09-02', 2)`);
		return db;
	}

	test("looks up the requested record among competing records", () => {
		const db = ledger();
		expect(getExpense(db, 83)).toMatchObject({
			id: 83, amount: 700, description: "Lunch", categoryId: 2, categoryName: "Food",
		});
		expect(getExpense(db, 999)).toBeNull();
	});

	test("deletes only the requested expense and a repeated delete changes nothing", () => {
		const db = ledger();
		const survivor = db.query("SELECT * FROM expenses WHERE id = 17").all();
		expect(deleteExpense(db, 83)).toBe(1);
		expect(db.query("SELECT * FROM expenses ORDER BY id").all()).toEqual(survivor);
		expect(deleteExpense(db, 83)).toBe(0);
		expect(db.query("SELECT * FROM expenses ORDER BY id").all()).toEqual(survivor);
		expect(db.query("SELECT COUNT(*) AS count FROM categories").get()).toEqual({ count: 3 });
	});

	test("creating an expense writes the values it returns into storage", () => {
		const db = ledger();
		const result = createExpense(db, {
			amount: 321, currency: "USD", description: "Books", categoryId: 3, spentAt: "2026-09-03",
		});
		expect(db.query("SELECT amount, currency, description, category_id, spent_at FROM expenses WHERE id = ?").get(result.id))
			.toEqual({ amount: 321, currency: "USD", description: "Books", category_id: 3, spent_at: "2026-09-03" });
		expect(db.query("SELECT COUNT(*) AS count FROM expenses").get()).toEqual({ count: 3 });
	});
});

describe("getCategorySummary", () => {
	test("totals and counts expenses per category", () => {
		const db = createTestDatabase({ withCategories: false });
		db.run(`
			INSERT INTO categories (id, name)
			VALUES (1, 'Transport'), (2, 'Food'), (3, 'Unused');
		`);
		db.run(`
			INSERT INTO expenses (amount, currency, description, spent_at, category_id)
			VALUES
				(150000, 'NGN', 'Fuel', '2026-08-01', 1),
				(50000, 'NGN', 'Bus fare', '2026-08-03', 1),
				(80000, 'NGN', 'Lunch', '2026-08-02', 2);
		`);

		const result = getCategorySummary(db);

		expect(result).toEqual([
			{
				id: 1,
				name: "Transport",
				expenseCount: 2,
				totalAmount: 200000,
				lastSpentAt: "2026-08-03",
			},
			{
				id: 2,
				name: "Food",
				expenseCount: 1,
				totalAmount: 80000,
				lastSpentAt: "2026-08-02",
			},
			{
				id: 3,
				name: "Unused",
				expenseCount: 0,
				totalAmount: 0,
				lastSpentAt: null,
			},
		]);

	});

	test("returns [] when there are no categories", () => {
		const db = createTestDatabase({ withCategories: false });

		expect(getCategorySummary(db)).toEqual([]);

	});
});
