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
import { format } from "date-fns";
import { Calendar, ListFilter, X } from "lucide-react";
import { type RefObject, type SubmitEvent, useRef, useState } from "react";
import { categories } from "../categories";
import { useMediaQuery } from "../hooks/use-media-query";
import { useRequest } from "../hooks/use-request";
import { color, font, size, space } from "../tokens.stylex";
import { sheet } from "../ui-styles";
import { AmountField } from "./amount-field";
import { CategoryDrawer } from "./category-drawer";
import { DatePicker } from "./date-picker";
import { FormFields } from "./form-fields";
import { StatusButton } from "./status-button";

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
	description: {
		fieldSizing: "content",
		// iOS zooms the page when a focused field is smaller than 16px.
		fontSize: { default: font.sizeBase, "@media (max-width: 720px)": font.sizeLg },
		marginBlockStart: space.md,
		minHeight: "4lh",
		resize: "none",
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
	fields: { gap: 0 },
	screenBody: { flex: 1, gap: 0, overflowY: "auto", padding: space.md },
	screenPills: {
		borderTopColor: color.line,
		borderTopStyle: "solid",
		borderTopWidth: 1,
		display: "flex",
		flexDirection: "row",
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
		height: size.controlLg,
		minHeight: size.controlLg,
		paddingInlineStart: space.insetSm,
		paddingInlineEnd: space.sm,
	},
	pillValue: { color: "inherit" },
	categoryMenu: { width: size.categoryMenuWidth },
	footer: { gap: space.xs, paddingBlockStart: 0 },
});

type AddExpenseDialogProps = {
	open: boolean;
	onOpenChange: (open: boolean) => void;
};

export function AddExpenseDialog({ open, onOpenChange }: AddExpenseDialogProps) {
	const amountRef = useRef<HTMLInputElement>(null);
	const isMobile = useMediaQuery("(max-width: 720px)");
	const form = <AddExpenseForm amountRef={amountRef} isMobile={isMobile} onClose={() => onOpenChange(false)} />;

	if (isMobile) {
		return (
			<Drawer open={open} onOpenChange={onOpenChange}>
				<DrawerPopup fullScreen initialFocus={amountRef}>
					{form}
				</DrawerPopup>
			</Drawer>
		);
	}

	return (
		<Dialog open={open} onOpenChange={onOpenChange}>
			<DialogContent initialFocus={amountRef} sx={styles.content}>
				{form}
			</DialogContent>
		</Dialog>
	);
}

type AddExpenseFormProps = {
	amountRef: RefObject<HTMLInputElement | null>;
	isMobile: boolean;
	onClose: () => void;
};

function AddExpenseForm({ amountRef, isMobile, onClose }: AddExpenseFormProps) {
	const [date, setDate] = useState<Date | null>(null);
	const { status, send } = useRequest({ onDone: onClose });

	const submit = (event: SubmitEvent<HTMLFormElement>) => {
		event.preventDefault();
		if (amountRef.current?.value) send();
		else amountRef.current?.focus();
	};

	const fields = (
		<>
			<AmountField inputRef={amountRef} />
			<textarea
				{...stylex.props(styles.bare, styles.description)}
				aria-label="Description"
				placeholder="Add description..."
			/>
		</>
	);

	const datePill = (
		<DatePicker
			trigger={
				<Button variant="ghost" size="sm" sx={[styles.chip, styles.pill]} type="button">
					<Calendar size={16} />
					{date ? format(date, "MMM d") : "Add date"}
				</Button>
			}
			value={date}
			onChange={setDate}
		/>
	);

	if (isMobile) {
		return (
			<form {...stylex.props(styles.form)} onSubmit={submit}>
				<div {...stylex.props(styles.screenHeader, sheet.headerDivider)}>
					<DrawerClose render={<Button variant="ghost" size="icon" type="button" />} aria-label="Close">
						<X size={16} />
					</DrawerClose>
					<DrawerTitle sx={sheet.title}>Add an expense</DrawerTitle>
					<StatusButton done="Created" status={status} sx={styles.create} type="submit" working="Creating…">
						Create
					</StatusButton>
				</div>
				<FormFields disabled={status === "working"} sx={styles.screenBody}>
					{fields}
				</FormFields>
				<FormFields disabled={status === "working"} sx={styles.screenPills}>
					<CategoryPill />
					{datePill}
				</FormFields>
			</form>
		);
	}

	return (
		<form {...stylex.props(styles.form)} onSubmit={submit}>
			<DialogHeader>
				<DialogTitle>Add an expense</DialogTitle>
				<DialogClose render={<Button variant="ghost" size="iconSm" aria-label="Close" sx={styles.chip} />}>
					<X size={14} />
				</DialogClose>
			</DialogHeader>

			<DialogBody sx={styles.body}>
				<FormFields disabled={status === "working"} sx={styles.fields}>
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
						{datePill}
					</div>
				</FormFields>
			</DialogBody>

			<DialogFooter sx={styles.footer}>
				<DialogClose disabled={status !== "idle"} render={<Button variant="secondary" size="sm" type="button" />}>
					Cancel
				</DialogClose>
				<StatusButton done="Expense created" status={status} type="submit" working="Creating…">
					Create expense
				</StatusButton>
			</DialogFooter>
		</form>
	);
}

// Lives inside the drawer popup, which unmounts on close, so every open starts with no category.
function CategoryPill() {
	const [category, setCategory] = useState("");

	return (
		<CategoryDrawer
			title="Category"
			trigger={
				<Button variant="ghost" size="sm" sx={[styles.chip, styles.pill]} type="button">
					<ListFilter size={16} />
					{category || "Add category"}
				</Button>
			}
			value={category}
			onChange={setCategory}
		/>
	);
}
