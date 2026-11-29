import { createFileRoute } from "@tanstack/react-router";
import * as stylex from "@stylexjs/stylex";
import { Gauge } from "lucide-react";
import { page, panel } from "../../../ui-styles";
import { color, font, radius, size, space } from "../../../tokens.stylex";

const styles = stylex.create({
	header: {
		display: "flex",
		alignItems: "center",
		columnGap: space.xl,
		flexWrap: "wrap",
		rowGap: space.md,
		justifyContent: "space-between",
		marginBottom: space.lg,
		minHeight: size.controlLg,
	},
	crumb: {
		alignItems: "center",
		color: color.inkFaint,
		display: "flex",
		fontSize: font.sizeSm,
		gap: space.xxs,
		marginBottom: space.xs,
	},
	title: {
		color: color.ink,
		fontSize: font.sizeHeading,
		fontWeight: font.weightSemibold,
		lineHeight: font.leadingTight,
	},
	empty: {
		alignItems: "center",
		display: "flex",
		flexDirection: "column",
		gap: space.xs,
		paddingBlock: space.xxl,
		paddingInline: space.lg,
		textAlign: "center",
	},
	emptyIcon: {
		alignItems: "center",
		backgroundColor: color.surfaceMuted,
		borderRadius: radius.md,
		color: color.inkSoft,
		display: "inline-flex",
		height: size.controlLg,
		justifyContent: "center",
		marginBottom: space.xs,
		width: size.controlLg,
	},
	emptyTitle: { color: color.ink, fontSize: font.sizeBase, fontWeight: font.weightSemibold },
	emptyCopy: { color: color.inkFaint, fontSize: font.sizeBase, maxWidth: 420 },
});

export const Route = createFileRoute("/_app/budgets/")({
	component: BudgetsPage,
});

function BudgetsPage() {
	return (
		<div {...stylex.props(page.root)}>
			<header {...stylex.props(styles.header)}>
				<div>
					<p {...stylex.props(styles.crumb)}>Planning</p>
					<h1 {...stylex.props(styles.title)}>Budgets</h1>
				</div>
			</header>

			<section {...stylex.props(panel.base, styles.empty)}>
				<span {...stylex.props(styles.emptyIcon)}>
					<Gauge size={18} />
				</span>
				<strong {...stylex.props(styles.emptyTitle)}>No budgets yet</strong>
				<p {...stylex.props(styles.emptyCopy)}>Set a monthly limit for a category to track how much room you have left.</p>
			</section>
		</div>
	);
}
