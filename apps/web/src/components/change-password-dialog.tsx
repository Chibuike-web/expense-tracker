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
import { space } from "../tokens.stylex";

const styles = stylex.create({
	content: { width: 420 },
	body: { display: "flex", flexDirection: "column", gap: space.md, padding: space.md },
});

const currentPassword = "ledgerly-2026";

type ChangePasswordDialogProps = {
	open: boolean;
	onOpenChange: (open: boolean) => void;
	onUpdated: () => void;
};

export function ChangePasswordDialog({ open, onOpenChange, onUpdated }: ChangePasswordDialogProps) {
	const [current, setCurrent] = useState("");
	const [next, setNext] = useState("");
	const [confirm, setConfirm] = useState("");
	const [submitted, setSubmitted] = useState(false);

	const currentError = submitted && current !== currentPassword ? "That isn't your current password." : undefined;
	const nextError =
		submitted && (next.length < 8 || !/[\d\W]/.test(next))
			? "Use at least 8 characters, with a number or symbol."
			: undefined;
	const confirmError = submitted && next !== confirm ? "The two passwords don't match." : undefined;

	const reset = () => {
		setCurrent("");
		setNext("");
		setConfirm("");
		setSubmitted(false);
	};

	return (
		<Dialog
			open={open}
			onOpenChange={(value) => {
				onOpenChange(value);
				if (!value) reset();
			}}
		>
			<DialogContent sx={styles.content}>
				<form
					onSubmit={(event) => {
						event.preventDefault();
						setSubmitted(true);
						if (current !== currentPassword || next.length < 8 || !/[\d\W]/.test(next) || next !== confirm) return;
						onUpdated();
						onOpenChange(false);
						reset();
					}}
				>
					<DialogHeader>
						<DialogTitle>Change password</DialogTitle>
						<DialogClose render={<Button variant="ghost" size="iconSm" aria-label="Close" />}>
							<X size={14} />
						</DialogClose>
					</DialogHeader>
					<DialogBody sx={styles.body}>
						<TextField
							autoComplete="current-password"
							autoFocus
							error={currentError}
							label="Current password"
							type="password"
							value={current}
							onChange={setCurrent}
						/>
						<TextField
							autoComplete="new-password"
							error={nextError}
							hint="At least 8 characters, with a number or symbol."
							label="New password"
							type="password"
							value={next}
							onChange={setNext}
						/>
						<TextField
							autoComplete="new-password"
							error={confirmError}
							label="Confirm new password"
							type="password"
							value={confirm}
							onChange={setConfirm}
						/>
					</DialogBody>
					<DialogFooter>
						<DialogClose render={<Button variant="secondary" size="sm" type="button" />}>Cancel</DialogClose>
						<Button size="sm" type="submit">
							Update password
						</Button>
					</DialogFooter>
				</form>
			</DialogContent>
		</Dialog>
	);
}
