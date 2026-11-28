import { z } from "zod";

const dateString = z.string().refine((value) => {
	const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
	if (!match) return false;

	const year = Number(match[1]);
	const month = Number(match[2]);
	const day = Number(match[3]);
	const date = new Date(Date.UTC(year, month - 1, day));

	return (
		date.getUTCFullYear() === year &&
		date.getUTCMonth() === month - 1 &&
		date.getUTCDate() === day
	);
}, {
	message: "must be a valid calendar date in YYYY-MM-DD format",
});

export const listExpensesQuerySchema = z.object({
	category: z.string().trim().min(1).max(100).optional(),
	page: z.coerce.number().int().min(1).default(1),
	limit: z.coerce.number().int().min(1).max(100).default(50),
});

const currencySchema = z
	.string()
	.regex(/^[A-Z]{3}$/, { message: "must be a three-letter uppercase code" });

const expenseFieldsSchema = z.object({
	amount: z.number().int().positive(),
	currency: currencySchema,
	description: z.string().trim().min(1).max(500),
	spentAt: dateString,
	categoryId: z.number().int().positive(),
});

export const createExpenseSchema = expenseFieldsSchema.extend({
	currency: currencySchema.default("NGN"),
});

export const updateExpenseSchema = expenseFieldsSchema
	.partial()
	.refine((value) => Object.keys(value).length > 0, {
		message: "at least one expense field is required",
	});

export type ListExpensesQuery = z.infer<typeof listExpensesQuerySchema>;
export type CreateExpenseInput = z.input<typeof createExpenseSchema>;
export type UpdateExpenseInput = z.infer<typeof updateExpenseSchema>;
export type CreateExpense = {
	id: number;
	amount: number;
	currency: string;
	description: string;
	spentAt: string;
	categoryId: number;
	createdAt: string;
	updatedAt: string;
};
