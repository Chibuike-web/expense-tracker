import {
	Button,
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@expensetracker/ui";
import * as stylex from "@stylexjs/stylex";
import { Calendar, ListFilter } from "lucide-react";
import { useState } from "react";
import { categories } from "../categories";
import { color, font, size, space } from "../tokens.stylex";

const styles = stylex.create({
	form: {
		alignItems: "flex-end",
		backgroundColor: color.surfaceSunken,
		display: "flex",
		flexWrap: "wrap",
		gap: space.lg,
		justifyContent: "space-between",
		paddingBlock: space.lg,
		paddingInline: space.lg,
	},
	fields: { display: "flex", flex: "1 1 360px", flexDirection: "column", maxWidth: 640 },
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
	pill: {
		borderWidth: 0,
		fontWeight: font.weightRegular,
		gap: space.xs,
		height: size.controlMd,
		minHeight: size.controlMd,
		paddingInlineStart: space.insetSm,
		paddingInlineEnd: space.sm,
	},
	pillValue: { color: "inherit" },
	categoryMenu: { width: size.categoryMenuWidth },
	actions: { display: "flex", gap: space.xs },
});

export type ExpenseDraft = {
	amount: number;
	description: string;
	category: string;
};

type EditExpenseRowProps = {
	expense: ExpenseDraft;
	date: string;
	onCancel: () => void;
	onSave: (draft: ExpenseDraft) => void;
};

export function EditExpenseRow({ expense, date, onCancel, onSave }: EditExpenseRowProps) {
	const [amount, setAmount] = useState(`₦${expense.amount.toLocaleString("en-NG")}`);
	const [description, setDescription] = useState(expense.description);
	const [category, setCategory] = useState(expense.category);

	const parsedAmount = Number(amount.replace(/[^\d.]/g, ""));
	const changed =
		parsedAmount !== expense.amount ||
		description.trim() !== expense.description ||
		category !== expense.category;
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
				if (changed && valid) onSave({ amount: parsedAmount, description: description.trim(), category });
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
						<SelectTrigger
							icon={<ListFilter size={16} />}
							chevron={false}
							aria-label="Category"
							sx={[styles.chip, styles.pill]}
						>
							<SelectValue sx={styles.pillValue} />
						</SelectTrigger>
						<SelectContent sx={styles.categoryMenu}>
							{categories.map((option) => (
								<SelectItem key={option.label} value={option.label}>
									{option.label}
								</SelectItem>
							))}
						</SelectContent>
					</Select>
					<Button variant="ghost" size="sm" sx={[styles.chip, styles.pill]} type="button">
						<Calendar size={16} />
						{date}
					</Button>
				</div>
			</div>
			<div {...stylex.props(styles.actions)}>
				<Button variant="ghost" size="sm" sx={styles.chip} type="button" onClick={onCancel}>
					Cancel
				</Button>
				<Button size="sm" type="submit" disabled={!changed || !valid}>
					Save
				</Button>
			</div>
		</form>
	);
}
