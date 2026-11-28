import { z } from "zod";
import {
	createCategory,
	createCategorySchema,
	createExpense,
	createExpenseSchema,
	initDatabase,
	listCategories,
	listExpenses,
	listExpensesQuerySchema,
} from "@expensetracker/db";

const MAX_JSON_BODY_SIZE = 16 * 1024;
const db = await initDatabase();

type JsonBodyResult = { ok: true; body: unknown } | { ok: false; response: Response };

function json(data: unknown, status = 200) {
	return Response.json(data, {
		status,
		headers: {
			"x-content-type-options": "nosniff",
			"x-frame-options": "SAMEORIGIN",
		},
	});
}

function hasJsonContentType(request: Request) {
	const contentType = request.headers.get("content-type")?.split(";", 1)[0]?.trim().toLowerCase();
	return contentType === "application/json";
}

async function readJsonBody(request: Request): Promise<JsonBodyResult> {
	if (!hasJsonContentType(request)) {
		return { ok: false, response: json({ error: "content-type must be application/json" }, 415) };
	}

	const text = await request.text();

	if (new TextEncoder().encode(text).byteLength > MAX_JSON_BODY_SIZE) {
		return { ok: false, response: json({ error: "request body is too large" }, 413) };
	}

	try {
		return { ok: true, body: JSON.parse(text) as unknown };
	} catch {
		return { ok: false, response: json({ error: "request body must be valid JSON" }, 400) };
	}
}

const server = Bun.serve({
	port: 7001,
	routes: {
		"/api/health": () => json({ status: "healthy" }),

		"/api/expenses": {
			GET: (request) => {
				const url = new URL(request.url);
				const parsed = listExpensesQuerySchema.safeParse({
					category: url.searchParams.get("category") ?? undefined,
					page: url.searchParams.get("page") ?? undefined,
					limit: url.searchParams.get("limit") ?? undefined,
				});

				if (!parsed.success) {
					return json({ error: z.flattenError(parsed.error) }, 400);
				}

				const { category, page, limit } = parsed.data;
				const expenses = listExpenses(db, {
					category,
					limit,
					offset: (page - 1) * limit,
				});

				return json({ data: expenses, page, limit });
			},

			POST: async (request) => {
				const result = await readJsonBody(request);

				if (!result.ok) {
					return result.response;
				}

				const parsed = createExpenseSchema.safeParse(result.body);

				if (!parsed.success) {
					return json({ error: z.flattenError(parsed.error) }, 400);
				}

				try {
					const expense = createExpense(db, parsed.data);
					return json({ data: expense, message: "" }, 201);
				} catch (error) {
					if (error instanceof Error && error.message.includes("FOREIGN KEY constraint failed")) {
						return json({ error: "category does not exist" }, 400);
					}

					console.error(error);
					return json({ error: "could not create expense" }, 500);
				}
			},
		},

		"/api/categories": {
			GET: () => json({ data: listCategories(db) }),

			POST: async (request) => {
				const result = await readJsonBody(request);

				if (!result.ok) {
					return result.response;
				}

				const parsed = createCategorySchema.safeParse(result.body);

				if (!parsed.success) {
					return json({ error: z.flattenError(parsed.error) }, 400);
				}

				try {
					return json({ data: createCategory(db, parsed.data.name) }, 201);
				} catch (error) {
					if (error instanceof Error && error.message === "Category already exists") {
						return json({ error: error.message }, 409);
					}

					console.error(error);
					return json({ error: "could not create category" }, 500);
				}
			},
		},

		"/api/expenses/:id": () =>
			json({ error: "expense detail routes are not implemented yet" }, 501),
	},

	fetch() {
		return json({ error: "not found" }, 404);
	},
});

console.log(`Plain Bun API running at ${server.url}`);
