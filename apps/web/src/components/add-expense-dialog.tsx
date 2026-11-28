import {
	Button,
	Dialog,
	DialogBody,
	DialogClose,
	DialogContent,
	DialogFooter,
	DialogHeader,
	DialogTitle,
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@expensetracker/ui";
import * as stylex from "@stylexjs/stylex";
import { Banknote, Calendar, ListFilter, X } from "lucide-react";
import { useRef } from "react";
import { categories } from "../categories";
import { color, font, size, space } from "../tokens.stylex";

const styles = stylex.create({
	content: { width: size.expenseDialogWidth },
	form: { display: "flex", flex: 1, flexDirection: "column", minHeight: 0 },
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
	body: {
		gap: 0,
		paddingBlockStart: space.xl,
		paddingBlockEnd: space.md,
		paddingInline: space.md,
	},
	bare: {
		backgroundColor: "transparent",
		borderWidth: 0,
		color: color.ink,
		fontFamily: "inherit",
		lineHeight: font.leadingNormal,
		outlineStyle: "none",
		padding: 0,
		"::placeholder": { color: color.inkFaint },
	},
	amount: { fontSize: font.sizeLg, fontVariantNumeric: "tabular-nums" },
	description: {
		fieldSizing: "content",
		fontSize: font.sizeBase,
		marginBlockStart: space.md,
		minHeight: "4lh",
		resize: "none",
	},
	quickAmounts: { display: "flex", flexWrap: "wrap", gap: space.xs, marginBlockStart: space.sm },
	quickAmount: {
		color: {
			default: color.inkFaint,
			":hover": { default: null, "@media (hover: hover)": color.inkSoft },
			":active": color.inkSoft,
		},
		fontVariantNumeric: "tabular-nums",
		fontWeight: font.weightRegular,
		minHeight: size.controlSm,
		paddingInlineStart: space.xs,
		paddingInlineEnd: space.insetSm,
	},
	pills: { display: "flex", flexWrap: "wrap", gap: space.xs, marginBlockStart: space.xxl },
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
	footer: { gap: space.xs, paddingBlockStart: 0 },
});

const quickAmounts = ["₦5,000", "₦10,000", "₦25,000"];

type AddExpenseDialogProps = {
	open: boolean;
	onOpenChange: (open: boolean) => void;
};

export function AddExpenseDialog({ open, onOpenChange }: AddExpenseDialogProps) {
	const amountRef = useRef<HTMLInputElement>(null);

	return (
		<Dialog open={open} onOpenChange={onOpenChange}>
			<DialogContent initialFocus={amountRef} sx={styles.content}>
				<form {...stylex.props(styles.form)} onSubmit={(event) => event.preventDefault()}>
					<DialogHeader>
						<DialogTitle>Add an expense</DialogTitle>
						<DialogClose
							render={<Button variant="ghost" size="iconSm" aria-label="Close" sx={styles.chip} />}
						>
							<X size={14} />
						</DialogClose>
					</DialogHeader>

					<DialogBody sx={styles.body}>
						<input
							{...stylex.props(styles.bare, styles.amount)}
							ref={amountRef}
							aria-label="Amount"
							placeholder="Enter amount"
							inputMode="decimal"
							autoComplete="off"
						/>
						<div {...stylex.props(styles.quickAmounts)}>
							{quickAmounts.map((amount) => (
								<Button
									key={amount}
									variant="secondary"
									size="sm"
									sx={styles.quickAmount}
									type="button"
								>
									<Banknote size={16} />
									{amount}
								</Button>
							))}
						</div>
						<textarea
							{...stylex.props(styles.bare, styles.description)}
							aria-label="Description"
							placeholder="Add description..."
						/>
						<div {...stylex.props(styles.pills)}>
							<Select>
								<SelectTrigger
									icon={<ListFilter size={16} />}
									chevron={false}
									aria-label="Category"
									sx={[styles.chip, styles.pill]}
								>
									<SelectValue placeholder="Add category" sx={styles.pillValue} />
								</SelectTrigger>
								<SelectContent sx={styles.categoryMenu}>
									{categories.map((category) => (
										<SelectItem key={category.label} value={category.label}>
											{category.label}
										</SelectItem>
									))}
								</SelectContent>
							</Select>
							<Button variant="ghost" size="sm" sx={[styles.chip, styles.pill]} type="button">
								<Calendar size={16} />
								Add date
							</Button>
						</div>
					</DialogBody>

					<DialogFooter sx={styles.footer}>
						<DialogClose
							render={<Button variant="ghost" size="sm" sx={styles.chip} type="button" />}
						>
							Cancel
						</DialogClose>
						<Button size="sm" type="submit">
							Create expense
						</Button>
					</DialogFooter>
				</form>
			</DialogContent>
		</Dialog>
	);
}
