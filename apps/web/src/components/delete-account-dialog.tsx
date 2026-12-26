import {
	Button,
	Dialog,
	DialogBody,
	DialogClose,
	DialogContent,
	DialogFooter,
	DialogHeader,
	DialogTitle,
} from "@expensetracker/ui";
import * as stylex from "@stylexjs/stylex";
import { X } from "lucide-react";
import { useState } from "react";
import { TextField } from "./text-field";
import { color, font, space } from "../tokens.stylex";

const styles = stylex.create({
	content: { width: 420 },
	body: { display: "flex", flexDirection: "column", gap: space.md, padding: space.md },
	copy: { color: color.inkSoft, fontSize: font.sizeBase, lineHeight: font.leadingNormal },
});

type DeleteAccountDialogProps = {
	open: boolean;
	onOpenChange: (open: boolean) => void;
	onDelete: () => void;
};

export function DeleteAccountDialog({ open, onOpenChange, onDelete }: DeleteAccountDialogProps) {
	const [typed, setTyped] = useState("");

	return (
		<Dialog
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
					<DialogHeader>
						<DialogTitle>Delete account</DialogTitle>
						<DialogClose render={<Button variant="ghost" size="iconSm" aria-label="Close" />}>
							<X size={14} />
						</DialogClose>
					</DialogHeader>
					<DialogBody sx={styles.body}>
						<p {...stylex.props(styles.copy)}>
							This permanently deletes your account, your ledger and its 24 expenses, budgets and
							categories, and it can't be undone.
						</p>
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
		</Dialog>
	);
}
