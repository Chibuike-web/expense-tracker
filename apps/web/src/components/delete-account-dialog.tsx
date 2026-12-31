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
import { useState } from "react";
import { TextField } from "./text-field";
import { font, space } from "../tokens.stylex";

const styles = stylex.create({
	content: { width: 420 },
	body: { gap: space.xs, padding: space.md, paddingBlockEnd: 0 },
	copy: { lineHeight: font.leadingNormal, marginBlockEnd: space.xs },
});

type DeleteAccountDialogProps = {
	open: boolean;
	onOpenChange: (open: boolean) => void;
	onDelete: () => void;
};

export function DeleteAccountDialog({ open, onOpenChange, onDelete }: DeleteAccountDialogProps) {
	const [typed, setTyped] = useState("");

	return (
		<AlertDialog
			open={open}
			onOpenChange={(value) => {
				onOpenChange(value);
				if (!value) setTyped("");
			}}
		>
			<DialogContent sx={styles.content}>
				<form
					onSubmit={(event) => {
						event.preventDefault();
						if (typed !== "DELETE") return;
						onDelete();
						onOpenChange(false);
						setTyped("");
					}}
				>
					<DialogBody sx={styles.body}>
						<DialogTitle>Delete account</DialogTitle>
						<DialogDescription sx={styles.copy}>
							This permanently deletes your account, your ledger and its 24 expenses, budgets and
							categories, and it can't be undone.
						</DialogDescription>
						<TextField autoFocus label="Type DELETE to confirm" value={typed} onChange={setTyped} />
					</DialogBody>
					<DialogFooter>
						<DialogClose render={<Button variant="secondary" size="sm" type="button" />}>Cancel</DialogClose>
						<Button variant="danger" size="sm" type="submit" disabled={typed !== "DELETE"}>
							Delete account
						</Button>
					</DialogFooter>
				</form>
			</DialogContent>
		</AlertDialog>
	);
}
