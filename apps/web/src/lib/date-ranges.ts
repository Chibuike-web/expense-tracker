import { format, isValid, parse, startOfMonth, startOfToday, subDays } from "date-fns";

export type DateRange = { from: Date; to: Date };

export type Period = "today" | "last-7-days" | "last-30-days" | "this-month";

export const periods: { value: Period; label: string }[] = [
	{ value: "today", label: "Today" },
	{ value: "last-7-days", label: "Last 7 days" },
	{ value: "last-30-days", label: "Last 30 days" },
	{ value: "this-month", label: "This month" },
];

// Ranges include today, so "last 7 days" starts 6 days back.
export function periodRange(period: Period): DateRange {
	const today = startOfToday();
	switch (period) {
		case "today":
			return { from: today, to: today };
		case "last-7-days":
			return { from: subDays(today, 6), to: today };
		case "last-30-days":
			return { from: subDays(today, 29), to: today };
		case "this-month":
			return { from: startOfMonth(today), to: today };
	}
}

export function formatRange({ from, to }: DateRange) {
	const start = format(from, "do MMM yyyy");
	const end = format(to, "do MMM yyyy");
	return start === end ? start : `${start} – ${end}`;
}

export const dateInputFormat = "do MMMM, yyyy";

export function parseDateInput(text: string): Date | null {
	const trimmed = text.trim();
	const date = parse(trimmed, dateInputFormat, startOfToday());
	if (!isValid(date)) return null;
	return format(date, dateInputFormat).toLowerCase() === trimmed.toLowerCase() ? date : null;
}
