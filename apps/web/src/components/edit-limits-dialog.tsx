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
import { useRequest } from "../hooks/use-request";
import { FormFields } from "./form-fields";
import { LimitInput } from "./limit-input";
import { StatusButton } from "./status-button";
import { color, font, space } from "../tokens.stylex";

const styles = stylex.create({
	content: { width: 570 },
	body: { padding: space.md },
	fields: { gap: space.lg },
	rowHead: {
		alignItems: "baseline",
		display: "flex",
		justifyContent: "space-between",
		marginBottom: space.xs,
	},
	label: { color: color.inkSoft },
	spentLabel: { color: color.inkFaint, fontSize: font.sizeSm },
	spent: {
		color: color.ink,
		fontSize: font.sizeBase,
		fontVariantNumeric: "tabular-nums",
		fontWeight: font.weightSemibold,
	},
	spentOver: { color: color.warning },
	summary: {
		borderTopColor: color.line,
		borderTopStyle: "solid",
		borderTopWidth: 1,
		color: color.inkFaint,
		fontSize: font.sizeSm,
		paddingTop: space.md,
	},
	summaryStrong: { color: color.ink, fontWeight: font.weightSemibold },
});

const naira = new Intl.NumberFormat("en-NG", {
	style: "currency",
	currency: "NGN",
	maximumFractionDigits: 0,
});

export type LimitRow = { label: string; limit: number; spent: number };

type EditLimitsFormProps = {
	rows: LimitRow[];
	focusOn?: string;
	budget: number;
	onSave: (limits: Record<string, number>) => void;
	onClose: () => void;
};

type EditLimitsDialogProps = Omit<EditLimitsFormProps, "onClose"> & {
	open: boolean;
	onOpenChange: (open: boolean) => void;
};

export function EditLimitsDialog({ open, onOpenChange, ...formProps }: EditLimitsDialogProps) {
	return (
		<Dialog open={open} onOpenChange={onOpenChange}>
			<DialogContent sx={styles.content}>
				<EditLimitsForm {...formProps} onClose={() => onOpenChange(false)} />
			</DialogContent>
		</Dialog>
	);
}

function EditLimitsForm({ rows, focusOn = rows[0]?.label, budget, onSave, onClose }: EditLimitsFormProps) {
	const [draft, setDraft] = useState<Record<string, string>>({});
	const { status, send } = useRequest({ onDone: onClose });
	const value = (row: LimitRow) => draft[row.label] ?? String(row.limit);
	const total = rows.reduce((sum, row) => sum + Number(value(row) || 0), 0);

	return (
		<form
			onSubmit={(event) => {
				event.preventDefault();
				send(() => onSave(Object.fromEntries(rows.map((row) => [row.label, Number(value(row) || 0)]))));
			}}
		>
			<DialogHeader>
				<DialogTitle>Edit limits</DialogTitle>
				<DialogClose render={<Button variant="ghost" size="iconSm" aria-label="Close" />}>
					<X size={14} />
				</DialogClose>
			</DialogHeader>
			<DialogBody sx={styles.body}>
				<FormFields disabled={status === "working"} sx={styles.fields}>
					{rows.map((row) => (
						<div key={row.label}>
							<div {...stylex.props(styles.rowHead)}>
								<span {...stylex.props(styles.label)}>{row.label}</span>
								<span {...stylex.props(styles.spentLabel)}>
									Spent so far{" "}
									<strong {...stylex.props(styles.spent, row.spent > row.limit && styles.spentOver)}>
										{naira.format(row.spent)}
									</strong>
								</span>
							</div>
							<LimitInput
								autoFocus={row.label === focusOn}
								label={`${row.label} limit`}
								value={value(row)}
								onChange={(next) => setDraft({ ...draft, [row.label]: next })}
							/>
						</div>
					))}
				</FormFields>
				<p {...stylex.props(styles.summary)}>
					<strong {...stylex.props(styles.summaryStrong)}>{naira.format(Math.max(budget - total, 0))}</strong>{" "}
					left to assign
				</p>
			</DialogBody>
			<DialogFooter>
				<DialogClose disabled={status !== "idle"} render={<Button variant="secondary" size="sm" type="button" />}>
					Cancel
				</DialogClose>
				<StatusButton done="Saved" status={status} type="submit" working="Saving…">
					Save limits
				</StatusButton>
			</DialogFooter>
		</form>
	);
}
