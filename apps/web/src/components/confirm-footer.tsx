import { Button, DialogClose, DialogFooter } from "@expensetracker/ui";
import { useRequest } from "../hooks/use-request";
import { StatusButton } from "./status-button";

type ConfirmFooterProps = {
	label: string;
	working: string;
	done: string;
	variant?: "primary" | "danger";
	onConfirm: () => void;
	onClose: () => void;
};

export function ConfirmFooter({ label, working, done, variant, onConfirm, onClose }: ConfirmFooterProps) {
	const { status, send } = useRequest({ onDone: onClose });

	return (
		<DialogFooter>
			<DialogClose disabled={status !== "idle"} render={<Button variant="secondary" size="sm" type="button" />}>
				Cancel
			</DialogClose>
			<StatusButton
				done={done}
				status={status}
				type="button"
				variant={variant}
				working={working}
				onClick={() => send(onConfirm)}
			>
				{label}
			</StatusButton>
		</DialogFooter>
	);
}
