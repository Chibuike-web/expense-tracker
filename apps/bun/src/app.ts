import type { Database } from "bun:sqlite";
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

const MAX_JSON_BODY_SIZE = 16 * 1024;

type JsonBodyResult = { ok: true; body: unknown } | { ok: false; response: Response };

function json(data: unknown, status = 200) {
	return Response.json(data, {
		status,
		headers: {
			"cross-origin-resource-policy": "same-origin",
			"cross-origin-opener-policy": "same-origin",
			"origin-agent-cluster": "?1",
			"referrer-policy": "no-referrer",
			"strict-transport-security": "max-age=15552000; includeSubDomains",
			"x-content-type-options": "nosniff",
			"x-dns-prefetch-control": "off",
			"x-download-options": "noopen",
			"x-frame-options": "SAMEORIGIN",
			"x-permitted-cross-domain-policies": "none",
			"x-xss-protection": "0",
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

	const tooLarge = () => ({ ok: false as const, response: json({ error: "request body is too large" }, 413) });
	const contentLength = request.headers.get("content-length");
	if (contentLength !== null && Number(contentLength) > MAX_JSON_BODY_SIZE) {
		return tooLarge();
	}

	let text = "";
	const reader = request.body?.getReader();
	if (reader) {
		const decoder = new TextDecoder();
		let size = 0;
		try {
			while (true) {
				const { done, value } = await reader.read();
				if (done) break;
				size += value.byteLength;
				if (size > MAX_JSON_BODY_SIZE) {
					await reader.cancel();
					return tooLarge();
				}
				text += decoder.decode(value, { stream: true });
			}
			text += decoder.decode();
		} finally {
			reader.releaseLock();
		}
	}

	try {
		return { ok: true, body: JSON.parse(text) as unknown };
	} catch {
		return { ok: false, response: json({ error: "request body must be valid JSON" }, 400) };
	}
}

export function startApi(db: Database, port = 7000, webOrigin = process.env.WEB_ORIGIN ?? "http://localhost:3000") {
	type Handler = (request: Request) => Response | Promise<Response>;

	function withCors(handler: Handler): Handler {
		return async (request) => {
			const origin = request.headers.get("origin");
			if (origin !== null && origin !== webOrigin) {
				return json({ error: "origin not allowed" }, 403);
			}

			const response = await handler(request);
			response.headers.append("Vary", "Origin");
			if (origin === webOrigin) {
				response.headers.set("Access-Control-Allow-Origin", origin);
			}
			return response;
		};
	}

	const preflight = withCors(() => new Response(null, {
		status: 204,
		headers: {
			"Access-Control-Allow-Methods": "GET, POST, OPTIONS",
			"Access-Control-Allow-Headers": "Content-Type",
		},
	}));
	return Bun.serve({
		port,
		routes: {
			"/api/health": { GET: withCors(() => json({ status: "healthy" })), OPTIONS: preflight },

			"/api/expenses": {
				GET: withCors((request) => {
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
				}),

				POST: withCors(async (request) => {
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
				}),
				OPTIONS: preflight,
			},

			"/api/categories": {
				GET: withCors(() => json({ data: listCategories(db) })),

				POST: withCors(async (request) => {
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
				}),
				OPTIONS: preflight,
			},

			"/api/expenses/:id": withCors(() =>
				json({ error: "expense detail routes are not implemented yet" }, 501)),
		},

		fetch: withCors(() => json({ error: "not found" }, 404)),
		error(error) {
			console.error(error);
			return json({ error: "internal server error" }, 500);
		},
	});
}
