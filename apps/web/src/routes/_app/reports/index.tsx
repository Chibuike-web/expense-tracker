import { createFileRoute } from "@tanstack/react-router";
import * as stylex from "@stylexjs/stylex";
import { ChartNoAxesColumnIncreasing } from "lucide-react";
import { page, panel } from "../../../ui-styles";
import { color, font, radius, size, space } from "../../../tokens.stylex";

const styles = stylex.create({
	header: {
		display: "flex",
		alignItems: { default: "flex-end", "@container (max-width: 800px)": "flex-start" },
		flexDirection: { default: "row", "@container (max-width: 800px)": "column" },
		gap: { default: space.xl, "@container (max-width: 800px)": space.md },
		justifyContent: "space-between",
		marginBottom: space.lg,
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
		fontSize: font.sizeXl,
		fontWeight: font.weightSemibold,
		lineHeight: font.leadingTight,
	},
	subtitle: {
		color: color.inkSoft,
		fontSize: font.sizeBase,
		lineHeight: font.leadingNormal,
		marginTop: space.xxs,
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

export const Route = createFileRoute("/_app/reports/")({
	component: ReportsPage,
});

function ReportsPage() {
	return (
		<div {...stylex.props(page.root)}>
			<header {...stylex.props(styles.header)}>
				<div>
					<p {...stylex.props(styles.crumb)}>Insights</p>
					<h1 {...stylex.props(styles.title)}>Reports</h1>
					<p {...stylex.props(styles.subtitle)}>Spending trends and category breakdowns over time.</p>
				</div>
			</header>

			<section {...stylex.props(panel.base, styles.empty)}>
				<span {...stylex.props(styles.emptyIcon)}>
					<ChartNoAxesColumnIncreasing size={18} />
				</span>
				<strong {...stylex.props(styles.emptyTitle)}>Reports are coming soon</strong>
				<p {...stylex.props(styles.emptyCopy)}>Once you have a few months of expenses, trends and breakdowns will show up here.</p>
			</section>
		</div>
	);
}
