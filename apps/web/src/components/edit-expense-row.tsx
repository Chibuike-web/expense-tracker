import {
	Button,
	Popover,
	PopoverContent,
	PopoverTrigger,
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@expensetracker/ui";
import * as stylex from "@stylexjs/stylex";
import { format, isSameDay, startOfMonth } from "date-fns";
import { Calendar, ChevronDown, ListFilter } from "lucide-react";
import { useState } from "react";
import { categories } from "../categories";
import { firstMonth, lastMonth, RangeCalendar } from "./range-calendar";
import { color, font, size, space } from "../tokens.stylex";

const styles = stylex.create({
	form: {
		alignItems: "flex-end",
		backgroundColor: color.surface,
		borderBottomColor: color.line,
		borderBottomStyle: "solid",
		borderBottomWidth: 1,
		display: "flex",
		flexWrap: "wrap",
		gap: space.lg,
		justifyContent: "space-between",
		paddingBlock: space.lg,
		paddingInlineEnd: {
			default: `calc(${space.lg} + 28px + ${space.md})`,
			"@media (max-width: 720px)": space.md,
		},
		paddingInlineStart: {
			default: `calc(${space.lg} + 16px + ${space.md})`,
			"@media (max-width: 720px)": space.md,
		},
	},
	fields: { display: "flex", flex: "1 1 360px", flexDirection: "column", maxWidth: { default: 640, "@media (max-width: 720px)": "none" } },
	bare: {
		backgroundColor: "transparent",
		borderWidth: 0,
		color: color.ink,
		fontFamily: "inherit",
		outlineStyle: "none",
		padding: 0,
		"::placeholder": { color: color.inkFaint },
	},
	amount: {
		fieldSizing: "content",
		fontSize: font.sizeDisplayLg,
		fontVariantNumeric: "tabular-nums",
		fontWeight: font.weightSemibold,
		letterSpacing: "-0.02em",
		lineHeight: font.leadingNormal,
		minWidth: "2ch",
	},
	description: {
		fieldSizing: "content",
		fontSize: font.sizeBase,
		lineHeight: font.leadingNormal,
		marginBlockStart: space.xs,
		resize: "none",
	},
	pills: { display: "flex", flexWrap: "wrap", gap: space.xs, marginBlockStart: space.md },
	chip: {
		backgroundColor: {
			default: color.iconChip,
			":hover": { default: null, "@media (hover: hover)": color.iconChipHover },
			":active": color.iconChipHover,
		},
		color: {
			default: color.inkSoft,
			":hover": { default: null, "@media (hover: hover)": color.ink },
			":active": color.ink,
		},
	},
	control: { width: { default: "auto", "@media (max-width: 720px)": "100%" } },
	datePill: { color: color.inkSoft, gap: space.xs, paddingInlineStart: space.md },
	dateLabel: { flexGrow: 1, textAlign: "start" },
	calendar: {
		paddingBlock: space.xs,
		paddingInline: space.md,
		width: { default: "auto", "@media (max-width: 720px)": "var(--anchor-width)" },
	},
	categoryMenu: {
		width: { default: size.categoryMenuWidth, "@media (max-width: 720px)": "var(--anchor-width)" },
	},
	actions: { display: "flex", gap: space.xs, width: { default: "auto", "@media (max-width: 720px)": "100%" } },
});

export type ExpenseDraft = {
	amount: number;
	description: string;
	category: string;
	date: Date;
};

type EditExpenseRowProps = {
	expense: ExpenseDraft;
	onCancel: () => void;
	onSave: (draft: ExpenseDraft) => void;
};

export function EditExpenseRow({ expense, onCancel, onSave }: EditExpenseRowProps) {
	const [amount, setAmount] = useState(`₦${expense.amount.toLocaleString("en-NG")}`);
	const [description, setDescription] = useState(expense.description);
	const [category, setCategory] = useState(expense.category);
	const [date, setDate] = useState(expense.date);
	const [month, setMonth] = useState(startOfMonth(expense.date));
	const [calendarOpen, setCalendarOpen] = useState(false);

	const parsedAmount = Number(amount.replace(/[^\d.]/g, ""));
	const changed =
		parsedAmount !== expense.amount ||
		description.trim() !== expense.description ||
		category !== expense.category ||
		!isSameDay(date, expense.date);
	const valid = parsedAmount > 0 && description.trim() !== "";

	return (
		<form
			{...stylex.props(styles.form)}
			aria-label="Edit expense"
			onKeyDown={(event) => {
				if (event.key === "Escape") onCancel();
			}}
			onSubmit={(event) => {
				event.preventDefault();
				if (changed && valid) onSave({ amount: parsedAmount, description: description.trim(), category, date });
			}}
		>
			<div {...stylex.props(styles.fields)}>
				<input
					{...stylex.props(styles.bare, styles.amount)}
					aria-label="Amount"
					autoComplete="off"
					autoFocus
					inputMode="decimal"
					value={amount}
					onChange={(event) => setAmount(event.target.value)}
				/>
				<textarea
					{...stylex.props(styles.bare, styles.description)}
					aria-label="Description"
					placeholder="Add description..."
					rows={1}
					value={description}
					onChange={(event) => setDescription(event.target.value)}
				/>
				<div {...stylex.props(styles.pills)}>
					<Select value={category} onValueChange={(value) => value && setCategory(value)}>
						<SelectTrigger icon={<ListFilter size={16} />} aria-label="Category" sx={styles.control}>
							<SelectValue />
						</SelectTrigger>
						<SelectContent sx={styles.categoryMenu}>
							{categories.map((option) => (
								<SelectItem key={option.label} value={option.label}>
									{option.label}
								</SelectItem>
							))}
						</SelectContent>
					</Select>
					<Popover open={calendarOpen} onOpenChange={setCalendarOpen}>
						<PopoverTrigger
							render={<Button variant="secondary" size="sm" sx={[styles.control, styles.datePill]} type="button" />}
						>
							<Calendar size={16} />
							<span {...stylex.props(styles.dateLabel)}>{format(date, "do MMM yyyy")}</span>
							<ChevronDown size={16} />
						</PopoverTrigger>
						<PopoverContent align="start" aria-label="Choose a date" sx={styles.calendar}>
							<RangeCalendar
								month={month}
								onMonthChange={setMonth}
								minMonth={firstMonth}
								maxMonth={lastMonth}
								from={date}
								to={date}
								onSelect={(day) => {
									setDate(day);
									setMonth(startOfMonth(day));
									setCalendarOpen(false);
								}}
								hovered={null}
								onHover={() => {}}
							/>
						</PopoverContent>
					</Popover>
				</div>
			</div>
			<div {...stylex.props(styles.actions)}>
				<Button variant="ghost" size="sm" sx={[styles.control, styles.chip]} type="button" onClick={onCancel}>
					Cancel
				</Button>
				<Button size="sm" sx={styles.control} type="submit" disabled={!changed || !valid}>
					Save
				</Button>
			</div>
		</form>
	);
}
