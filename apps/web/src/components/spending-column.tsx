import { Tooltip, TooltipContent, TooltipTrigger } from "@expensetracker/ui";
import * as stylex from "@stylexjs/stylex";
import type { ComponentProps } from "react";
import { expenses } from "../expenses";
import { color, radius, shadow, space } from "../tokens.stylex";
import { hoverCard } from "../ui-styles";

const styles = stylex.create({
	column: {
		backgroundColor: "transparent",
		borderRadius: radius.sm,
		borderWidth: 0,
		boxShadow: { default: "none", ":focus-visible": shadow.focusRing },
		flex: 1,
		minWidth: 0,
		outline: "none",
		padding: 0,
	},
	open: { backgroundColor: `color-mix(in oklch, ${color.ink} 6%, transparent)` },
	card: { width: 256 },
	rows: { display: "grid", gap: space.xxs, marginTop: space.xs },
	row: { color: color.inkSoft, display: "flex", justifyContent: "space-between" },
	amount: { color: color.ink },
});

const naira = new Intl.NumberFormat("en-NG", {
	style: "currency",
	currency: "NGN",
	maximumFractionDigits: 0,
});

type SpendingColumnProps = {
	title: string;
	firstDay: number;
	lastDay: number;
	total: number;
	open: boolean;
	onOpenChange: (open: boolean) => void;
	side: ComponentProps<typeof TooltipContent>["side"];
	tabIndex: number;
};

export function SpendingColumn({ title, firstDay, lastDay, total, open, onOpenChange, side, tabIndex }: SpendingColumnProps) {
	const biggest = expenses
		.filter((expense) => expense.date.getDate() >= firstDay && expense.date.getDate() <= lastDay)
		.sort((left, right) => right.amount - left.amount)
		.slice(0, 2);
	const other = total - biggest.reduce((sum, expense) => sum + expense.amount, 0);
	const names = biggest.map((expense) => `${expense.name} ${naira.format(expense.amount)}`).join(", ");

	return (
		<Tooltip open={open} onOpenChange={onOpenChange} disableHoverablePopup>
			<TooltipTrigger
				sx={[styles.column, open && styles.open]}
				closeOnClick={false}
				onClick={() => onOpenChange(true)}
				tabIndex={tabIndex}
				aria-label={`${title}, ${naira.format(total)}, ${names}`}
			/>
			<TooltipContent side={side} sx={[hoverCard.base, styles.card]}>
				<div {...stylex.props(hoverCard.heading)}>
					{title} <span>{naira.format(total)}</span>
				</div>
				<div {...stylex.props(styles.rows)}>
					{biggest.map((expense) => (
						<div {...stylex.props(styles.row)} key={expense.id}>
							{expense.name} <span {...stylex.props(styles.amount)}>{naira.format(expense.amount)}</span>
						</div>
					))}
					{other > 0 && (
						<div {...stylex.props(styles.row)}>
							Other <span {...stylex.props(styles.amount)}>{naira.format(other)}</span>
						</div>
					)}
				</div>
			</TooltipContent>
		</Tooltip>
	);
}
