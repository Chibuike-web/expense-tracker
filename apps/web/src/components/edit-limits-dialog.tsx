import {
	Button,
	Dialog,
	DialogBody,
	DialogClose,
	DialogContent,
	DialogDescription,
	DialogFooter,
	DialogHeader,
	DialogTitle,
} from "@expensetracker/ui";
import * as stylex from "@stylexjs/stylex";
import { X } from "lucide-react";
import { useState } from "react";
import { LimitInput } from "./limit-input";
import { color, font, space } from "../tokens.stylex";

const styles = stylex.create({
	content: { width: 570 },
	body: { padding: space.md },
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

type EditLimitsDialogProps = {
	open: boolean;
	onOpenChange: (open: boolean) => void;
	rows: LimitRow[];
	budget: number;
	onSave: (limits: Record<string, number>) => void;
};

export function EditLimitsDialog({ open, onOpenChange, rows, budget, onSave }: EditLimitsDialogProps) {
	const [draft, setDraft] = useState<Record<string, string>>({});
	const value = (row: LimitRow) => draft[row.label] ?? String(row.limit);
	const total = rows.reduce((sum, row) => sum + Number(value(row) || 0), 0);

	return (
		<Dialog
			open={open}
			onOpenChange={(next) => {
				onOpenChange(next);
				if (!next) setDraft({});
			}}
		>
			<DialogContent sx={styles.content}>
				<form
					onSubmit={(event) => {
						event.preventDefault();
						onSave(Object.fromEntries(rows.map((row) => [row.label, Number(value(row) || 0)])));
						onOpenChange(false);
						setDraft({});
					}}
				>
					<DialogHeader>
						<DialogTitle>Edit limits</DialogTitle>
						<DialogClose render={<Button variant="ghost" size="iconSm" aria-label="Close" />}>
							<X size={14} />
						</DialogClose>
					</DialogHeader>
					<DialogBody sx={styles.body}>
						<DialogDescription>
							Set how much each category can take in a month. Changes apply to August and reset with
							it on Sep 1.
						</DialogDescription>
						{rows.map((row, index) => (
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
									autoFocus={index === 0}
									label={`${row.label} limit`}
									value={value(row)}
									onChange={(next) => setDraft({ ...draft, [row.label]: next })}
								/>
							</div>
						))}
						<p {...stylex.props(styles.summary)}>
							<strong {...stylex.props(styles.summaryStrong)}>{naira.format(total)}</strong> in limits ·{" "}
							{naira.format(Math.max(budget - total, 0))} of your {naira.format(budget)} budget not
							assigned
						</p>
					</DialogBody>
					<DialogFooter>
						<DialogClose render={<Button variant="ghost" size="sm" type="button" />}>Cancel</DialogClose>
						<Button size="sm" type="submit">
							Save limits
						</Button>
					</DialogFooter>
				</form>
			</DialogContent>
		</Dialog>
	);
}
