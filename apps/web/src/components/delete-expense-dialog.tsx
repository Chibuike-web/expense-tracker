import {
	AlertDialog,
	Button,
	DialogBody,
	DialogClose,
	DialogContent,
	DialogDescription,
	DialogFooter,
	DialogTitle,
} from "@expensetracker/ui";
import * as stylex from "@stylexjs/stylex";
import { format } from "date-fns";
import { color, font, space } from "../tokens.stylex";

const styles = stylex.create({
	content: { width: 420 },
	body: { gap: space.xs, padding: space.md, paddingBlockEnd: 0 },
	copy: { lineHeight: font.leadingNormal },
	amount: { color: color.ink, fontWeight: font.weightMedium },
});

type DeleteExpenseDialogProps = {
	expenses: { name: string; amount: number; date: Date }[];
	open: boolean;
	onOpenChange: (open: boolean) => void;
	onDelete: () => void;
	finalFocus: () => HTMLElement | true | null;
};

export function DeleteExpenseDialog({ expenses, open, onOpenChange, onDelete, finalFocus }: DeleteExpenseDialogProps) {
	const [expense] = expenses;
	const total = expenses.reduce((sum, item) => sum + item.amount, 0);
	const amount = <strong {...stylex.props(styles.amount)}>₦{total.toLocaleString("en-NG")}</strong>;
	let title = "Delete this expense?";
	let summary = (
		<>
			{expense.name}, {amount} on {format(expense.date, "MMM d")}
		</>
	);
	if (expenses.length > 1) {
		title = `Delete ${expenses.length} expenses?`;
		summary = <>The selected expenses, {amount} in total</>;
	}

	return (
		<AlertDialog open={open} onOpenChange={onOpenChange}>
			<DialogContent finalFocus={finalFocus} sx={styles.content}>
				<DialogBody sx={styles.body}>
					<DialogTitle>{title}</DialogTitle>
					<DialogDescription sx={styles.copy}>
						{summary}, will be removed from your expenses, and this can't be undone.
					</DialogDescription>
				</DialogBody>
				<DialogFooter>
					<DialogClose render={<Button variant="secondary" size="sm" type="button" />}>Cancel</DialogClose>
					<Button variant="danger" size="sm" type="button" onClick={onDelete}>
						Delete
					</Button>
				</DialogFooter>
			</DialogContent>
		</AlertDialog>
	);
}
