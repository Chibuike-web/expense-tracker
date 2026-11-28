/// <reference path="./sql.d.ts" />
import type { Database } from "bun:sqlite";
import type { CreateExpense, CreateExpenseInput } from "./schema/expense-schema";
import listCategoriesSql from "./sql/list-categories.sql" with { type: "text" };
import createCategorySql from "./sql/create-category.sql" with { type: "text" };
import listExpensesSql from "./sql/list-expenses.sql" with { type: "text" };
import listExpensesByCategoryNameSql from "./sql/list-expenses-by-category-name.sql" with { type: "text" };
import listExpensesByCategoryIdSql from "./sql/list-expenses-by-category-id.sql" with { type: "text" };
import getExpenseSql from "./sql/get-expense.sql" with { type: "text" };
import createExpenseSql from "./sql/create-expense.sql" with { type: "text" };
import deleteExpenseSql from "./sql/delete-expense.sql" with { type: "text" };
import getCategorySummarySql from "./sql/get-category-summary.sql" with { type: "text" };

export type Category = {
	id: number;
	name: string;
	createdAt: string;
};

export type Expense = {
	id: number;
	amount: number;
	currency: string;
	description: string;
	spentAt: string;
	categoryId: number;
	categoryName: string;
	createdAt: string;
	updatedAt: string;
};

export function listCategories(db: Database) {
	return db.query<Category, []>(listCategoriesSql).all();
}

export function createCategory(db: Database, name: string) {
	if (!name.trim()) {
		throw new Error("Category name is required");
	}
	const normalizedName = name.trim();
	try {
		return db.query(createCategorySql).get(normalizedName) as Category;
	} catch (error) {
		if (
			error instanceof Error &&
			error.message.includes("UNIQUE constraint failed: categories.name")
		) {
			throw new Error("Category already exists");
		}

		throw error;
	}
}

export function listExpenses(
	db: Database,
	options: { category?: string; categoryId?: number; limit?: number; offset?: number } = {},
) {
	const limit = options.limit ?? 50;
	const offset = options.offset ?? 0;

	if (options.category === undefined && options.categoryId === undefined) {
		return db.query<Expense, [number, number]>(listExpensesSql).all(limit, offset);
	}

	if (options.category !== undefined) {
		return db
			.query<Expense, [string, number, number]>(listExpensesByCategoryNameSql)
			.all(options.category, limit, offset);
	}

	const categoryId = options.categoryId;
	if (categoryId === undefined) {
		throw new Error("categoryId is required when filtering by category ID");
	}

	return db
		.query<Expense, [number, number, number]>(listExpensesByCategoryIdSql)
		.all(categoryId, limit, offset);
}

export function getExpense(db: Database, id: number) {
	return db.query<Expense, [number]>(getExpenseSql).get(id) as Expense | null;
}

export function createExpense(db: Database, input: CreateExpenseInput): CreateExpense {
	return db
		.query(createExpenseSql)
		.get(
			input.amount,
			input.currency ?? "NGN",
			input.description,
			input.spentAt,
			input.categoryId,
		) as Omit<Expense, "categoryName">;
}

export function deleteExpense(db: Database, id: number) {
	return db.query(deleteExpenseSql).run(id).changes;
}

export type CategorySummary = {
	id: number;
	name: string;
	expenseCount: number;
	totalAmount: number;
	lastSpentAt: string | null;
};

export function getCategorySummary(db: Database) {
	return db.query<CategorySummary, []>(getCategorySummarySql).all();
}
