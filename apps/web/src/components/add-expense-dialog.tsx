import {
	Button,
	Dialog,
	DialogBody,
	DialogClose,
	DialogContent,
	DialogFooter,
	DialogHeader,
	DialogTitle,
	Drawer,
	DrawerClose,
	DrawerPopup,
	DrawerTitle,
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@expensetracker/ui";
import * as stylex from "@stylexjs/stylex";
import { Banknote, Calendar, ListFilter, X } from "lucide-react";
import { useRef, useState } from "react";
import { categories } from "../categories";
import { useMediaQuery } from "../hooks/use-media-query";
import { color, font, size, space } from "../tokens.stylex";
import { sheet } from "../ui-styles";
import { CategoryDrawer } from "./category-drawer";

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
	amount: {
		fontSize: { default: font.sizeLg, "@media (max-width: 720px)": font.sizeXl },
		fontVariantNumeric: "tabular-nums",
	},
	description: {
		fieldSizing: "content",
		// iOS zooms the page when a focused field is smaller than 16px.
		fontSize: { default: font.sizeBase, "@media (max-width: 720px)": font.sizeLg },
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
	screenHeader: {
		alignItems: "center",
		display: "flex",
		flexShrink: 0,
		gap: space.xs,
		height: 56,
		paddingInlineEnd: space.sm,
		paddingInlineStart: space.xs,
	},
	screenBody: { flex: 1, overflowY: "auto", padding: space.md },
	screenPills: {
		borderTopColor: color.line,
		borderTopStyle: "solid",
		borderTopWidth: 1,
		display: "flex",
		flexShrink: 0,
		gap: space.xs,
		paddingBlockEnd: `max(${space.xs}, env(safe-area-inset-bottom))`,
		paddingBlockStart: space.xs,
		paddingInline: space.sm,
	},
	create: { marginInlineStart: "auto" },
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
	const isMobile = useMediaQuery("(max-width: 720px)");

	const fields = (
		<>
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
		</>
	);

	const dateButton = (
		<Button variant="ghost" size="sm" sx={[styles.chip, styles.pill]} type="button">
			<Calendar size={16} />
			Add date
		</Button>
	);

	if (isMobile) {
		return (
			<Drawer open={open} onOpenChange={onOpenChange}>
				<DrawerPopup fullScreen initialFocus={amountRef}>
					<form {...stylex.props(styles.form)} onSubmit={(event) => event.preventDefault()}>
						<div {...stylex.props(styles.screenHeader, sheet.headerDivider)}>
							<DrawerClose
								render={<Button variant="ghost" size="icon" type="button" />}
								aria-label="Close"
							>
								<X size={16} />
							</DrawerClose>
							<DrawerTitle sx={sheet.title}>Add an expense</DrawerTitle>
							<Button size="sm" type="submit" sx={styles.create}>
								Create
							</Button>
						</div>
						<div {...stylex.props(styles.screenBody)}>{fields}</div>
						<div {...stylex.props(styles.screenPills)}>
							<CategoryPill />
							{dateButton}
						</div>
					</form>
				</DrawerPopup>
			</Drawer>
		);
	}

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
						{fields}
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
									{categories.map((option) => (
										<SelectItem key={option.label} value={option.label}>
											{option.label}
										</SelectItem>
									))}
								</SelectContent>
							</Select>
							{dateButton}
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

// Lives inside the drawer popup, which unmounts on close, so every open starts with no category.
function CategoryPill() {
	const [value, setValue] = useState("");
	const selected = categories.find((category) => category.label.toLowerCase() === value);

	return (
		<CategoryDrawer
			title="Category"
			trigger={
				<Button variant="ghost" size="sm" sx={[styles.chip, styles.pill]} type="button">
					<ListFilter size={16} />
					{selected?.label ?? "Add category"}
				</Button>
			}
			value={value}
			onChange={setValue}
		/>
	);
}
