import { TooltipContent } from "@expensetracker/ui";
import * as stylex from "@stylexjs/stylex";
import type { ComponentProps } from "react";
import { color, font, radius, shadow, space } from "../tokens.stylex";

const styles = stylex.create({
	card: {
		borderRadius: radius.lg,
		boxShadow: shadow.menu,
		fontSize: font.sizeBase,
		fontVariantNumeric: "tabular-nums",
		fontWeight: font.weightRegular,
		lineHeight: font.leadingNormal,
		paddingBlock: space.sm,
		paddingInline: space.md,
		width: 256,
	},
	row: { alignItems: "center", display: "flex", gap: space.xs },
	heading: { fontWeight: font.weightSemibold },
	verdict: { color: color.inkSoft },
	under: { color: color.positive, fontWeight: font.weightMedium },
	over: { color: color.negative, fontWeight: font.weightMedium },
	reasons: { display: "grid", gap: space.xxs, marginTop: space.sm },
	label: { color: color.inkSoft, fontSize: font.sizeSm },
	name: { color: color.inkSoft },
	dot: { borderRadius: radius.full, height: 8, width: 8 },
	amount: { marginLeft: "auto" },
});

export type MonthReason = { name: string; amount: string; dot?: stylex.StyleXStyles };

type MonthHoverCardProps = {
	month: string;
	total: string;
	difference: string;
	verdict: string;
	isOver: boolean;
	reasonLabel?: string;
	reasons: MonthReason[];
	side: ComponentProps<typeof TooltipContent>["side"];
};

export function MonthHoverCard({
	month,
	total,
	difference,
	verdict,
	isOver,
	reasonLabel,
	reasons,
	side,
}: MonthHoverCardProps) {
	return (
		<TooltipContent sx={styles.card} side={side}>
			<div {...stylex.props(styles.row, styles.heading)}>
				{month}
				<span {...stylex.props(styles.amount)}>{total}</span>
			</div>
			<p {...stylex.props(styles.verdict)}>
				<span {...stylex.props(isOver ? styles.over : styles.under)}>{difference}</span> {verdict}
			</p>
			<div {...stylex.props(styles.reasons)}>
				{reasonLabel && <span {...stylex.props(styles.label)}>{reasonLabel}</span>}
				{reasons.map((reason) => (
					<div {...stylex.props(styles.row)} key={reason.name}>
						{reason.dot && <i {...stylex.props(styles.dot, reason.dot)} />}
						<span {...stylex.props(styles.name)}>{reason.name}</span>
						<span {...stylex.props(styles.amount)}>{reason.amount}</span>
					</div>
				))}
			</div>
		</TooltipContent>
	);
}
