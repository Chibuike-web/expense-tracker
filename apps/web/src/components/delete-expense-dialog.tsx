import {
	AlertDialog,
	Button,
	DialogBody,
	DialogClose,
	DialogContent,
	DialogDescription,
	DialogFooter,
	DialogHeader,
	DialogTitle,
} from "@expensetracker/ui";
import * as stylex from "@stylexjs/stylex";
import { format } from "date-fns";
import { X } from "lucide-react";
import { color, font, space } from "../tokens.stylex";

const styles = stylex.create({
	content: { width: 420 },
	body: { padding: space.md },
	copy: { lineHeight: font.leadingNormal },
	amount: { color: color.ink, fontWeight: font.weightMedium },
});

type DeleteExpenseDialogProps = {
	expense: { name: string; amount: number; date: Date };
	open: boolean;
	onOpenChange: (open: boolean) => void;
	onDelete: () => void;
	finalFocus: () => HTMLElement | true | null;
};

export function DeleteExpenseDialog({ expense, open, onOpenChange, onDelete, finalFocus }: DeleteExpenseDialogProps) {
	return (
		<AlertDialog open={open} onOpenChange={onOpenChange}>
			<DialogContent finalFocus={finalFocus} sx={styles.content}>
				<DialogHeader>
					<DialogTitle>Delete this expense?</DialogTitle>
					<DialogClose render={<Button variant="ghost" size="iconSm" aria-label="Close" />}>
						<X size={14} />
					</DialogClose>
				</DialogHeader>
				<DialogBody sx={styles.body}>
					<DialogDescription sx={styles.copy}>
						{expense.name},{" "}
						<strong {...stylex.props(styles.amount)}>₦{expense.amount.toLocaleString("en-NG")}</strong> on{" "}
						{format(expense.date, "MMM d")}, will be removed from your expenses, and this can't be undone.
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
