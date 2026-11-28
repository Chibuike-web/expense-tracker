import type { Database } from "bun:sqlite";
import { Hono, type MiddlewareHandler } from "hono";
import { bodyLimit } from "hono/body-limit";
import { secureHeaders } from "hono/secure-headers";
import { z } from "zod";
import {
	createCategory,
	createCategorySchema,
	createExpense,
	createExpenseSchema,
	listCategories,
	listExpenses,
	listExpensesQuerySchema,
} from "@expensetracker/db";

export const MAX_JSON_BODY_SIZE = 16 * 1024;

const requireJson: MiddlewareHandler = async (context, next) => {
	const contentType = context.req.header("content-type")?.split(";", 1)[0]?.trim().toLowerCase();

	if (contentType !== "application/json") {
		return context.json({ error: "content-type must be application/json" }, 415);
	}

	await next();
};

const limitJsonBody = bodyLimit({
	maxSize: MAX_JSON_BODY_SIZE,
	onError: (context) => context.json({ error: "request body is too large" }, 413),
});

export function createHonoApp(db: Database) {
	const app = new Hono();

	app.use("*", secureHeaders());

	app.get("/api/health", (context) => context.json({ status: "healthy" }));

	app.get("/api/expenses", (context) => {
		const parsed = listExpensesQuerySchema.safeParse({
			category: context.req.query("category"),
			page: context.req.query("page"),
			limit: context.req.query("limit"),
		});

		if (!parsed.success) {
			return context.json({ error: z.flattenError(parsed.error) }, 400);
		}

		const { category, page, limit } = parsed.data;
		const expenses = listExpenses(db, {
			category,
			limit,
			offset: (page - 1) * limit,
		});

		return context.json({ data: expenses, page, limit });
	});

	app.post("/api/expenses", requireJson, limitJsonBody, async (context) => {
		let body: unknown;

		try {
			body = await context.req.json();
		} catch {
			return context.json({ error: "request body must be valid JSON" }, 400);
		}

		const parsed = createExpenseSchema.safeParse(body);

		if (!parsed.success) {
			return context.json({ error: z.flattenError(parsed.error) }, 400);
		}

		try {
			const expense = createExpense(db, parsed.data);
			return context.json({ data: expense, message: "" }, 201);
		} catch (error) {
			if (error instanceof Error && error.message.includes("FOREIGN KEY constraint failed")) {
				return context.json({ error: "category does not exist" }, 400);
			}

			console.error(error);
			return context.json({ error: "could not create expense" }, 500);
		}
	});

	app.get("/api/categories", (context) => {
		const categories = listCategories(db);
		return context.json({ data: categories });
	});

	app.post("/api/categories", requireJson, limitJsonBody, async (context) => {
		let body: unknown;

		try {
			body = await context.req.json();
		} catch {
			return context.json({ error: "request body must be valid JSON" }, 400);
		}

		const parsed = createCategorySchema.safeParse(body);

		if (!parsed.success) {
			return context.json({ error: z.flattenError(parsed.error) }, 400);
		}

		try {
			const category = createCategory(db, parsed.data.name);
			return context.json({ data: category }, 201);
		} catch (error) {
			if (error instanceof Error && error.message === "Category already exists") {
				return context.json({ error: error.message }, 409);
			}

			console.error(error);
			return context.json({ error: "could not create category" }, 500);
		}
	});

	app.all("/api/expenses/:id", (context) =>
		context.json({ error: "expense detail routes are not implemented yet" }, 501),
	);

	app.notFound((context) => context.json({ error: "not found" }, 404));
	app.onError((error, context) => {
		console.error(error);
		return context.json({ error: "internal server error" }, 500);
	});

	return app;
}
