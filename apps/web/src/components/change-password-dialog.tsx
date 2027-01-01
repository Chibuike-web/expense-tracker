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
import { account } from "../account";
import { useRequest } from "../hooks/use-request";
import { FormFields } from "./form-fields";
import { StatusButton } from "./status-button";
import { TextField } from "./text-field";
import { space } from "../tokens.stylex";

const styles = stylex.create({
	content: { width: 420 },
	body: { padding: space.md },
});

type ChangePasswordDialogProps = {
	open: boolean;
	onOpenChange: (open: boolean) => void;
};

export function ChangePasswordDialog({ open, onOpenChange }: ChangePasswordDialogProps) {
	return (
		<Dialog open={open} onOpenChange={onOpenChange}>
			<DialogContent sx={styles.content}>
				<ChangePasswordForm onClose={() => onOpenChange(false)} />
			</DialogContent>
		</Dialog>
	);
}

function ChangePasswordForm({ onClose }: { onClose: () => void }) {
	const [current, setCurrent] = useState("");
	const [next, setNext] = useState("");
	const [confirm, setConfirm] = useState("");
	const [submitted, setSubmitted] = useState(false);
	const { status, send } = useRequest({ onDone: onClose });

	const isCurrentWrong = current !== account.password;
	const isNextWeak = next.length < 8 || !/[\d\W]/.test(next);
	const isConfirmDifferent = next !== confirm;

	return (
		<form
			onSubmit={(event) => {
				event.preventDefault();
				setSubmitted(true);
				if (isCurrentWrong || isNextWeak || isConfirmDifferent) return;
				send();
			}}
		>
			<DialogHeader>
				<DialogTitle>Change password</DialogTitle>
				<DialogClose render={<Button variant="ghost" size="iconSm" aria-label="Close" />}>
					<X size={14} />
				</DialogClose>
			</DialogHeader>
			<DialogBody sx={styles.body}>
				<FormFields disabled={status === "working"}>
					<TextField
						autoComplete="current-password"
						autoFocus
						error={submitted && isCurrentWrong ? "That isn't your current password." : undefined}
						label="Current password"
						type="password"
						value={current}
						onChange={setCurrent}
					/>
					<TextField
						autoComplete="new-password"
						error={submitted && isNextWeak ? "Use at least 8 characters, with a number or symbol." : undefined}
						hint="At least 8 characters, with a number or symbol."
						label="New password"
						type="password"
						value={next}
						onChange={setNext}
					/>
					<TextField
						autoComplete="new-password"
						error={submitted && isConfirmDifferent ? "The two passwords don't match." : undefined}
						label="Confirm new password"
						type="password"
						value={confirm}
						onChange={setConfirm}
					/>
				</FormFields>
			</DialogBody>
			<DialogFooter>
				<DialogClose disabled={status !== "idle"} render={<Button variant="secondary" size="sm" type="button" />}>
					Cancel
				</DialogClose>
				<StatusButton done="Password updated" status={status} type="submit" working="Updating…">
					Update password
				</StatusButton>
			</DialogFooter>
		</form>
	);
}
