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
import { useRequest } from "../hooks/use-request";
import { FormFields } from "./form-fields";
import { StatusButton } from "./status-button";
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
	onDeleted: () => void;
};

export function DeleteAccountDialog({ open, onOpenChange, onDeleted }: DeleteAccountDialogProps) {
	return (
		<AlertDialog open={open} onOpenChange={onOpenChange}>
			<DialogContent sx={styles.content}>
				<DeleteAccountForm onDeleted={onDeleted} />
			</DialogContent>
		</AlertDialog>
	);
}

function DeleteAccountForm({ onDeleted }: { onDeleted: () => void }) {
	const [typed, setTyped] = useState("");
	const { status, send } = useRequest({ onDone: onDeleted });

	return (
		<form
			onSubmit={(event) => {
				event.preventDefault();
				if (typed === "DELETE") send();
			}}
		>
			<DialogBody sx={styles.body}>
				<DialogTitle>Delete account</DialogTitle>
				<DialogDescription sx={styles.copy}>
					This permanently deletes your account, your ledger and its 24 expenses, budgets and
					categories, and it can't be undone.
				</DialogDescription>
				<FormFields disabled={status === "working"}>
					<TextField autoFocus label="Type DELETE to confirm" value={typed} onChange={setTyped} />
				</FormFields>
			</DialogBody>
			<DialogFooter>
				<DialogClose disabled={status !== "idle"} render={<Button variant="secondary" size="sm" type="button" />}>
					Cancel
				</DialogClose>
				<StatusButton
					disabled={typed !== "DELETE"}
					done="Account deleted"
					status={status}
					type="submit"
					variant="danger"
					working="Deleting…"
				>
					Delete account
				</StatusButton>
			</DialogFooter>
		</form>
	);
}
